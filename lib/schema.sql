-- Skema Database Sistem Pakar Diagnosis Kerusakan Laptop
-- Engine: MySQL 8.x / MariaDB

CREATE DATABASE IF NOT EXISTS `sistem_pakar_laptop` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `sistem_pakar_laptop`;

-- 1. Tabel Admins
CREATE TABLE IF NOT EXISTS `admins` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Tabel Gejala
CREATE TABLE IF NOT EXISTS `gejala` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `kode_gejala` VARCHAR(10) NOT NULL UNIQUE,
  `nama_gejala` VARCHAR(255) NOT NULL,
  `kategori` VARCHAR(50) NOT NULL DEFAULT 'umum',
  `deskripsi` TEXT NULL,
  `aktif` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Tabel Kerusakan
CREATE TABLE IF NOT EXISTS `kerusakan` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `kode_kerusakan` VARCHAR(10) NOT NULL UNIQUE,
  `nama_kerusakan` VARCHAR(150) NOT NULL,
  `deskripsi` TEXT NOT NULL,
  `solusi` TEXT NOT NULL,
  `tingkat_keparahan` ENUM('ringan', 'sedang', 'kritis') DEFAULT 'sedang',
  `aktif` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 4. Tabel Aturan
CREATE TABLE IF NOT EXISTS `aturan` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `kode_aturan` VARCHAR(10) NOT NULL UNIQUE,
  `kerusakan_id` BIGINT UNSIGNED NOT NULL,
  `nama_aturan` VARCHAR(200) NOT NULL,
  `aktif` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_aturan_kerusakan` FOREIGN KEY (`kerusakan_id`) REFERENCES `kerusakan` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 5. Tabel Relasi Aturan - Gejala (Many-to-Many Kondisi)
CREATE TABLE IF NOT EXISTS `aturan_gejala` (
  `aturan_id` BIGINT UNSIGNED NOT NULL,
  `gejala_id` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`aturan_id`, `gejala_id`),
  CONSTRAINT `fk_ag_aturan` FOREIGN KEY (`aturan_id`) REFERENCES `aturan` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ag_gejala` FOREIGN KEY (`gejala_id`) REFERENCES `gejala` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 6. Tabel Diagnosis (Audit Riwayat)
CREATE TABLE IF NOT EXISTS `diagnosis` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `kode_diagnosis` VARCHAR(40) NOT NULL UNIQUE,
  `hasil_ringkasan` TEXT NOT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 7. Tabel Relasi Diagnosis - Gejala yang Dipilih
CREATE TABLE IF NOT EXISTS `diagnosis_gejala` (
  `diagnosis_id` BIGINT UNSIGNED NOT NULL,
  `gejala_id` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`diagnosis_id`, `gejala_id`),
  CONSTRAINT `fk_dg_diagnosis` FOREIGN KEY (`diagnosis_id`) REFERENCES `diagnosis` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_dg_gejala` FOREIGN KEY (`gejala_id`) REFERENCES `gejala` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 8. Tabel Relasi Diagnosis - Aturan Terpenuhi
CREATE TABLE IF NOT EXISTS `diagnosis_aturan` (
  `diagnosis_id` BIGINT UNSIGNED NOT NULL,
  `aturan_id` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`diagnosis_id`, `aturan_id`),
  CONSTRAINT `fk_da_diagnosis` FOREIGN KEY (`diagnosis_id`) REFERENCES `diagnosis` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_da_aturan` FOREIGN KEY (`aturan_id`) REFERENCES `aturan` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB;

