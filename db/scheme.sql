-- ============================================================
-- SKEMA DATABASE HSE ENVIRONMENT (TiDB Cloud / MySQL)
-- Jalankan langsung di SQL Editor TiDB Cloud
-- ============================================================

CREATE DATABASE IF NOT EXISTS hse_environment;
USE hse_environment;

-- 1. Tabel Users (Login HttpOnly Session Cookie)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  nama_lengkap VARCHAR(100) NOT NULL,
  role ENUM('admin', 'operator') NOT NULL DEFAULT 'operator',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Akun Awal Admin (Password default: admin123 - hash SHA-256 hex)
-- SHA-256('admin123') = 240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9
INSERT INTO users (username, password_hash, nama_lengkap, role)
VALUES ('admin', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'Administrator HSE', 'admin')
ON DUPLICATE KEY UPDATE username = username;

-- 2. Tabel Master Options (Untuk Tombol Tambah Nama_Mesin & Kategori)
CREATE TABLE IF NOT EXISTS master_options (
  id INT AUTO_INCREMENT PRIMARY KEY,
  group_key VARCHAR(50) NOT NULL,
  label VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_group_label (group_key, label)
);

-- Seed Data Master Default
INSERT IGNORE INTO master_options (group_key, label) VALUES
  ('mesin_produksi', 'CZL1'),
  ('mesin_produksi', 'CZL2'),
  ('kategori_waste', 'Waste Input'),
  ('kategori_waste', 'Waste Output'),
  ('kategori_recycle', 'Domestik 1'),
  ('kategori_recycle', 'Domestik 2'),
  ('kategori_recycle', 'Domestik 3'),
  ('kategori_lb3', 'B3'),
  ('kategori_lb3', '3R B3'),
  ('kategori_lb3', 'Third Party');

-- 3. Menu Produksi
CREATE TABLE IF NOT EXISTS produksi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  nama_mesin VARCHAR(100) NOT NULL,
  jumlah DECIMAL(18, 2) NOT NULL DEFAULT 0,
  file_id VARCHAR(255) DEFAULT NULL,
  file_url TEXT DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Menu Water -> Sub Menu Clean Water
CREATE TABLE IF NOT EXISTS water_clean (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_sumur VARCHAR(100) NOT NULL,
  tanggal DATE NOT NULL,
  jumlah DECIMAL(18, 2) NOT NULL DEFAULT 0,
  harga DECIMAL(18, 2) NOT NULL DEFAULT 0,
  file_id VARCHAR(255) DEFAULT NULL,
  file_url TEXT DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Menu Water -> Sub Menu Waste Water
CREATE TABLE IF NOT EXISTS water_waste (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  kategori VARCHAR(100) NOT NULL,
  volume_m3 DECIMAL(18, 2) NOT NULL DEFAULT 0,
  ph DECIMAL(5, 2) NOT NULL DEFAULT 7.00,
  file_id VARCHAR(255) DEFAULT NULL,
  file_url TEXT DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Menu Water -> Sub Menu Recycle Water
CREATE TABLE IF NOT EXISTS water_recycle (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tanggal DATE NOT NULL,
  kategori VARCHAR(100) NOT NULL,
  volume_m3 DECIMAL(18, 2) NOT NULL DEFAULT 0,
  harga DECIMAL(18, 2) NOT NULL DEFAULT 0,
  file_id VARCHAR(255) DEFAULT NULL,
  file_url TEXT DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Menu LB3
CREATE TABLE IF NOT EXISTS lb3 (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_limbah VARCHAR(150) NOT NULL,
  kategori VARCHAR(100) NOT NULL,
  code VARCHAR(50) NOT NULL,
  tanggal DATE NOT NULL,
  quantity DECIMAL(18, 2) NOT NULL DEFAULT 0,
  harga DECIMAL(18, 2) NOT NULL DEFAULT 0,
  file_id VARCHAR(255) DEFAULT NULL,
  file_url TEXT DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Menu Energy
CREATE TABLE IF NOT EXISTS energy (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_energy VARCHAR(100) NOT NULL,
  tanggal DATE NOT NULL,
  volume_m3 DECIMAL(18, 2) NOT NULL DEFAULT 0,
  gj DECIMAL(18, 2) NOT NULL DEFAULT 0,
  file_id VARCHAR(255) DEFAULT NULL,
  file_url TEXT DEFAULT NULL,
  created_by VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);