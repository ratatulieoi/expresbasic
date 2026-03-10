-- Database: database_pemrograman_framework
-- Run these on the VPS MySQL after creating the database

CREATE DATABASE IF NOT EXISTS database_pemrograman_framework;
USE database_pemrograman_framework;

-- Tabel kategori (sudah ada dari modul sebelumnya)
CREATE TABLE IF NOT EXISTS kategori (
    id_kategori INT(11) NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nama_kategori VARCHAR(255) DEFAULT NULL
);

-- Tabel produk (Modul 9 - Multer)
CREATE TABLE IF NOT EXISTS produk (
    id INT(11) NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nama_produk VARCHAR(255) DEFAULT NULL,
    gambar_produk VARCHAR(255) DEFAULT NULL,
    kategori_id INT(11) DEFAULT NULL
);

-- Tabel users (Modul 10 - JWT)
CREATE TABLE IF NOT EXISTS users (
    id INT(11) NOT NULL AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL,
    token TEXT DEFAULT NULL
);

-- Insert sample kategori data
INSERT INTO kategori (nama_kategori) VALUES ('Elektronik'), ('Peralatan Rumah'), ('Makanan');
