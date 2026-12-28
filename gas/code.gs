/**
 * ============================================================
 * GOOGLE APPS SCRIPT BRIDGE - HSE ENVIRONMENT
 * Menyimpan lampiran foto / dokumen ke Google Drive
 * Deploy sebagai Web App:
 * - Execute as: Me
 * - Who has access: Anyone
 * ============================================================
 */

const SHARED_SECRET = 'GANTI_DENGAN_SECRET_KUAT_ANDA';
const ROOT_FOLDER_PATH = ['Claudeflare', 'HSE', 'Environtment'];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');

    // Validasi token keamanan dari Cloudflare Worker
    if (body.secret !== SHARED_SECRET) {
      return jsonResponse({ success: false, error: 'Unauthorized: invalid secret' }, 401);
    }

    const action = body.action || 'upload';

    if (action === 'delete') {
      return handleDelete(body);
    }

    return handleUpload(body);
  } catch (err) {
    return jsonResponse({ success: false, error: err.message || String(err) }, 500);
  }
}

function handleUpload(body) {
  const { base64, filename, mimeType, folderName } = body;
  if (!base64 || !filename) {
    return jsonResponse({ success: false, error: 'base64 dan filename wajib diisi' }, 400);
  }

  // Ambil atau buat jalur folder bertingkat: My Drive > Claudeflare > HSE > Environtment
  let currentFolder = DriveApp.getRootFolder();
  for (let i = 0; i < ROOT_FOLDER_PATH.length; i++) {
    currentFolder = getOrCreateFolder(currentFolder, ROOT_FOLDER_PATH[i]);
  }

  // Tentukan subfolder otomatis: 'gambar' untuk image/*, selain itu 'dokumen'
  const isImage = mimeType && mimeType.toLowerCase().startsWith('image/');
  const subFolderName = folderName || (isImage ? 'gambar' : 'dokumen');
  const targetFolder = getOrCreateFolder(currentFolder, subFolderName);

  // Decode base64 ke blob
  const cleanBase64 = base64.includes(',') ? base64.split(',')[1] : base64;
  const decoded = Utilities.base64Decode(cleanBase64);
  const blob = Utilities.newBlob(decoded, mimeType || 'application/octet-stream', filename);

  // Buat file & atur izin lihat melalui link
  const file = targetFolder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  const fileId = file.getId();
  return jsonResponse({
    success: true,
    fileId: fileId,
    fileName: file.getName(),
    mimeType: file.getMimeType(),
    folder: ROOT_FOLDER_PATH.join('/') + '/' + subFolderName,
    viewUrl: 'https://drive.google.com/file/d/' + fileId + '/view',
    directUrl: 'https://drive.google.com/uc?export=view&id=' + fileId
  });
}

function handleDelete(body) {
  const { fileId } = body;
  if (!fileId) {
    return jsonResponse({ success: false, error: 'fileId wajib diisi' }, 400);
  }
  const file = DriveApp.getFileById(fileId);
  file.setTrashed(true);
  return jsonResponse({ success: true, deletedId: fileId });
}

function getOrCreateFolder(parentFolder, name) {
  const iter = parentFolder.getFoldersByName(name);
  if (iter.hasNext()) {
    return iter.next();
  }
  return parentFolder.createFolder(name);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}