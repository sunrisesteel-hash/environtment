/**
 * ============================================================
 * CLOUDFLARE WORKER BACKEND - HSE ENVIRONMENT
 * Autentikasi: HttpOnly Session Cookie (HMAC SHA-256)
 * 100% BEBAS API_KEY di sisi Frontend
 * Database: TiDB Cloud Serverless Driver (@tidbcloud/serverless)
 * ============================================================
 */

import { connect } from '@tidbcloud/serverless';

const SESSION_COOKIE_NAME = 'hse_session';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 hari

// Pemetaan tabel & kolom yang diizinkan untuk mencegah SQL injection
const MODULE_CONFIG = {
  produksi: {
    table: 'produksi',
    columns: ['tanggal', 'nama_mesin', 'jumlah', 'file_id', 'file_url'],
    orderBy: 'tanggal DESC, id DESC'
  },
  water_clean: {
    table: 'water_clean',
    columns: ['nama_sumur', 'tanggal', 'jumlah', 'harga', 'file_id', 'file_url'],
    orderBy: 'tanggal DESC, id DESC'
  },
  water_waste: {
    table: 'water_waste',
    columns: ['tanggal', 'kategori', 'volume_m3', 'ph', 'file_id', 'file_url'],
    orderBy: 'tanggal DESC, id DESC'
  },
  water_recycle: {
    table: 'water_recycle',
    columns: ['tanggal', 'kategori', 'volume_m3', 'harga', 'file_id', 'file_url'],
    orderBy: 'tanggal DESC, id DESC'
  },
  lb3: {
    table: 'lb3',
    columns: ['nama_limbah', 'kategori', 'code', 'tanggal', 'quantity', 'harga', 'file_id', 'file_url'],
    orderBy: 'tanggal DESC, id DESC'
  },
  energy: {
    table: 'energy',
    columns: ['nama_energy', 'tanggal', 'volume_m3', 'gj', 'file_id', 'file_url'],
    orderBy: 'tanggal DESC, id DESC'
  }
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const corsHeaders = buildCorsHeaders(origin);

    // Preflight CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    // Route API
    if (url.pathname.startsWith('/api/')) {
      try {
        return await handleApi(request, env, url, corsHeaders);
      } catch (err) {
        return json({ success: false, error: err.message || 'Internal Server Error' }, 500, corsHeaders);
      }
    }

    // Static assets (public/)
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response('Not Found', { status: 404 });
  }
};

async function handleApi(request, env, url, corsHeaders) {
  const path = url.pathname;
  const method = request.method;

  // 1. Health Check (Public)
  if (path === '/api/health' && method === 'GET') {
    return json({ success: true, status: 'ok', timestamp: new Date().toISOString() }, 200, corsHeaders);
  }

  // 2. Login (Public)
  if (path === '/api/auth/login' && method === 'POST') {
    const body = await request.json();
    const username = String(body.username || '').trim();
    const password = String(body.password || '');

    if (!username || !password) {
      return json({ success: false, error: 'Username dan password wajib diisi' }, 400, corsHeaders);
    }

    const conn = getDb(env);
    const rows = await conn.execute(
      'SELECT id, username, password_hash, nama_lengkap, role FROM users WHERE username = ? LIMIT 1',
      [username]
    );
    const user = rows[0];
    if (!user) {
      return json({ success: false, error: 'Username atau password salah' }, 401, corsHeaders);
    }

    const hash = await sha256Hex(password);
    if (hash !== user.password_hash) {
      return json({ success: false, error: 'Username atau password salah' }, 401, corsHeaders);
    }

    const token = await signSession(
      { uid: user.id, username: user.username, nama: user.nama_lengkap, role: user.role },
      env.SESSION_SECRET || 'dev-session-secret-change-me'
    );

    const headers = new Headers(corsHeaders);
    headers.set(
      'Set-Cookie',
      `${SESSION_COOKIE_NAME}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${SESSION_MAX_AGE}`
    );

    return json(
      {
        success: true,
        user: { id: user.id, username: user.username, nama_lengkap: user.nama_lengkap, role: user.role }
      },
      200,
      headers
    );
  }

  // 3. Logout
  if (path === '/api/auth/logout' && method === 'POST') {
    const headers = new Headers(corsHeaders);
    headers.set(
      'Set-Cookie',
      `${SESSION_COOKIE_NAME}=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0`
    );
    return json({ success: true }, 200, headers);
  }

  // Middleware Verifikasi HttpOnly Session Cookie
  const session = await verifySession(request, env.SESSION_SECRET || 'dev-session-secret-change-me');
  if (!session) {
    return json({ success: false, error: 'Sesi berakhir. Silakan login kembali.' }, 401, corsHeaders);
  }

  // 4. Cek Sesi Aktif
  if (path === '/api/auth/me' && method === 'GET') {
    return json({ success: true, user: session }, 200, corsHeaders);
  }

  // 4a. Ganti Password Sendiri (Semua Role yang Sedang Login)
  if (path === '/api/auth/change-password' && method === 'POST') {
    const body = await request.json();
    const oldPassword = String(body.old_password || '');
    const newPassword = String(body.new_password || '');

    if (!oldPassword || !newPassword) {
      return json({ success: false, error: 'Password lama dan password baru wajib diisi' }, 400, corsHeaders);
    }

    const conn = getDb(env);
    const rows = await conn.execute('SELECT password_hash FROM users WHERE id = ? LIMIT 1', [session.uid]);
    const user = rows[0];
    if (!user) {
      return json({ success: false, error: 'User tidak ditemukan' }, 404, corsHeaders);
    }

    const oldHash = await sha256Hex(oldPassword);
    if (oldHash !== user.password_hash) {
      return json({ success: false, error: 'Password lama salah' }, 400, corsHeaders);
    }

    const newHash = await sha256Hex(newPassword);
    await conn.execute('UPDATE users SET password_hash = ? WHERE id = ?', [newHash, session.uid]);
    return json({ success: true, message: 'Password berhasil diperbarui' }, 200, corsHeaders);
  }

  // 4b. Manajemen User (Khusus Admin)
  if (path.startsWith('/api/users')) {
    if (session.role !== 'admin') {
      return json({ success: false, error: 'Akses ditolak. Hanya Admin yang dapat mengelola user.' }, 403, corsHeaders);
    }
    const conn = getDb(env);
    const uMatch = path.match(/^\/api\/users(?:\/(\d+))?$/);
    const uid = uMatch && uMatch[1] ? Number(uMatch[1]) : null;

    if (method === 'GET') {
      const rows = await conn.execute('SELECT id, username, nama_lengkap, role, created_at FROM users ORDER BY id ASC');
      return json({ success: true, data: rows }, 200, corsHeaders);
    }

    if (method === 'POST') {
      const body = await request.json();
      const username = String(body.username || '').trim();
      const nama_lengkap = String(body.nama_lengkap || '').trim();
      const password = String(body.password || '');
      const role = ['admin', 'operator', 'user'].includes(body.role) ? body.role : 'user';
      if (!username || !password || !nama_lengkap) {
        return json({ success: false, error: 'Username, nama lengkap, dan password wajib diisi' }, 400, corsHeaders);
      }
      const password_hash = await sha256Hex(password);
      try {
        const res = await conn.execute(
          'INSERT INTO users (username, password_hash, nama_lengkap, role) VALUES (?, ?, ?, ?)',
          [username, password_hash, nama_lengkap, role]
        );
        return json({ success: true, id: res.insertId ?? null, role }, 201, corsHeaders);
      } catch (err) {
        const msg = String(err.message || err);
        if (msg.toLowerCase().includes('duplicate')) {
          return json({ success: false, error: `Username "${username}" sudah terdaftar.` }, 409, corsHeaders);
        }
        return json({ success: false, error: 'Gagal menyimpan user ke database: ' + msg }, 500, corsHeaders);
      }
    }

    if (method === 'PUT' && uid) {
      const body = await request.json();
      const sets = [];
      const vals = [];
      if (body.nama_lengkap !== undefined) { sets.push('nama_lengkap = ?'); vals.push(String(body.nama_lengkap).trim()); }
      if (body.role && ['admin', 'operator', 'user'].includes(body.role)) { sets.push('role = ?'); vals.push(body.role); }
      if (body.password) { sets.push('password_hash = ?'); vals.push(await sha256Hex(String(body.password))); }
      if (!sets.length) return json({ success: false, error: 'Tidak ada data yang diubah' }, 400, corsHeaders);
      vals.push(uid);
      await conn.execute(`UPDATE users SET ${sets.join(', ')} WHERE id = ?`, vals);
      return json({ success: true, id: uid }, 200, corsHeaders);
    }

    if (method === 'DELETE' && uid) {
      if (uid === session.uid) {
        return json({ success: false, error: 'Tidak dapat menghapus akun sendiri' }, 400, corsHeaders);
      }
      await conn.execute('DELETE FROM users WHERE id = ?', [uid]);
      return json({ success: true, id: uid }, 200, corsHeaders);
    }
  }

  // 5. Proxy Upload ke Google Drive (via GAS Bridge)
  if (path === '/api/upload' && method === 'POST') {
    const body = await request.json();
    const gasRes = await fetch(env.GAS_DRIVE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'upload',
        secret: env.GAS_SECRET,
        base64: body.base64,
        filename: body.filename,
        mimeType: body.mimeType,
        folderName: body.folderName || 'General'
      })
    });
    const data = await gasRes.json();
    return json(data, gasRes.ok ? 200 : 500, corsHeaders);
  }

  // 6. Proxy Hapus File Google Drive
  if (path === '/api/delete-file' && method === 'POST') {
    const body = await request.json();
    const gasRes = await fetch(env.GAS_DRIVE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'delete',
        secret: env.GAS_SECRET,
        fileId: body.fileId
      })
    });
    const data = await gasRes.json();
    return json(data, gasRes.ok ? 200 : 500, corsHeaders);
  }

  const conn = getDb(env);

  // 7. Master Options (GET / POST) untuk Tombol Tambah Nama_Mesin & Kategori
  if (path === '/api/master' && method === 'GET') {
    const rows = await conn.execute('SELECT group_key, label FROM master_options ORDER BY id ASC');
    const grouped = {};
    for (const r of rows) {
      if (!grouped[r.group_key]) grouped[r.group_key] = [];
      grouped[r.group_key].push(r.label);
    }
    return json({ success: true, data: grouped }, 200, corsHeaders);
  }

  if (path === '/api/master' && method === 'POST') {
    const body = await request.json();
    const groupKey = String(body.group_key || '').trim();
    const label = String(body.label || '').trim();
    if (!groupKey || !label) {
      return json({ success: false, error: 'group_key dan label wajib diisi' }, 400, corsHeaders);
    }
    await conn.execute(
      'INSERT IGNORE INTO master_options (group_key, label) VALUES (?, ?)',
      [groupKey, label]
    );
    return json({ success: true, group_key: groupKey, label }, 201, corsHeaders);
  }

  // 8. CRUD Dinamis untuk semua modul HSE Environment
  const match = path.match(/^\/api\/data\/([a-z0-9_]+)(?:\/(\d+))?$/);
  if (match) {
    const moduleKey = match[1];
    const id = match[2] ? Number(match[2]) : null;
    const cfg = MODULE_CONFIG[moduleKey];

    if (!cfg) {
      return json({ success: false, error: 'Modul tidak ditemukan' }, 404, corsHeaders);
    }

    if (method === 'GET') {
      const rows = await conn.execute(`SELECT * FROM ${cfg.table} ORDER BY ${cfg.orderBy} LIMIT 500`);
      return json({ success: true, data: rows }, 200, corsHeaders);
    }

    if (method === 'POST') {
      if (session.role === 'user') {
        return json({ success: false, error: 'Level User hanya dapat melihat data.' }, 403, corsHeaders);
      }
      const body = await request.json();
      const cols = [];
      const vals = [];
      for (const col of cfg.columns) {
        if (body[col] !== undefined) {
          cols.push(col);
          vals.push(body[col] === '' ? null : body[col]);
        }
      }
      cols.push('created_by');
      vals.push(session.username);

      const placeholders = cols.map(() => '?').join(', ');
      const result = await conn.execute(
        `INSERT INTO ${cfg.table} (${cols.join(', ')}) VALUES (${placeholders})`,
        vals
      );
      return json({ success: true, id: result.insertId }, 201, corsHeaders);
    }

    if (method === 'PUT' && id) {
      if (session.role !== 'admin') {
        return json({ success: false, error: 'Hanya Admin yang dapat mengedit data.' }, 403, corsHeaders);
      }
      const body = await request.json();
      const sets = [];
      const vals = [];
      for (const col of cfg.columns) {
        if (body[col] !== undefined) {
          sets.push(`${col} = ?`);
          vals.push(body[col] === '' ? null : body[col]);
        }
      }
      if (!sets.length) {
        return json({ success: false, error: 'Tidak ada kolom yang diperbarui' }, 400, corsHeaders);
      }
      vals.push(id);
      await conn.execute(`UPDATE ${cfg.table} SET ${sets.join(', ')} WHERE id = ?`, vals);
      return json({ success: true, id }, 200, corsHeaders);
    }

    if (method === 'DELETE' && id) {
      if (session.role !== 'admin') {
        return json({ success: false, error: 'Hanya Admin yang dapat menghapus data.' }, 403, corsHeaders);
      }
      await conn.execute(`DELETE FROM ${cfg.table} WHERE id = ?`, [id]);
      return json({ success: true, id }, 200, corsHeaders);
    }
  }

  return json({ success: false, error: 'Endpoint tidak ditemukan' }, 404, corsHeaders);
}

function getDb(env) {
  return connect({
    host: env.TIDB_HOST,
    username: env.TIDB_USER,
    password: env.TIDB_PASSWORD,
    database: env.TIDB_DATABASE || 'hse_environment'
  });
}

function buildCorsHeaders(origin) {
  const allowed =
    !origin ||
    origin.includes('localhost') ||
    origin.includes('127.0.0.1') ||
    origin.endsWith('.pages.dev') ||
    origin.endsWith('.workers.dev');

  return {
    'Access-Control-Allow-Origin': allowed && origin ? origin : '*',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };
}

function json(data, status = 200, extraHeaders = {}) {
  const headers = new Headers(extraHeaders);
  headers.set('Content-Type', 'application/json');
  return new Response(JSON.stringify(data), { status, headers });
}

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function signSession(payload, secret) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE;
  const data = btoa(JSON.stringify({ ...payload, exp }));
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  const sig = Array.from(new Uint8Array(sigBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
  return `${data}.${sig}`;
}

async function verifySession(request, secret) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${SESSION_COOKIE_NAME}=([^;]+)`));
  if (!match) return null;

  const [data, sig] = match[1].split('.');
  if (!data || !sig) return null;

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const expectedBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  const expectedSig = Array.from(new Uint8Array(expectedBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
  if (sig !== expectedSig) return null;

  try {
    const parsed = JSON.parse(atob(data));
    if (parsed.exp && parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}
