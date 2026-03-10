var express = require('express');
var router = express.Router();
var connection = require('../config/database');
const authenticateToken = require('../config/middleware/jwt');

// GET all kategori (protected)
router.get('/', authenticateToken, function(req, res) {
    connection.query('SELECT * FROM kategori', function(err, rows) {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        res.json({ data: rows });
    });
});

// GET kategori by id
router.get('/:id', function(req, res) {
    connection.query('SELECT * FROM kategori WHERE id_kategori = ?', [req.params.id], function(err, rows) {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Kategori not found' });
        }
        res.json({ data: rows[0] });
    });
});

// POST create kategori (via /store)
router.post('/store', function(req, res) {
    var { nama_kategori } = req.body;
    if (!nama_kategori) {
        return res.status(400).json({ message: 'nama_kategori is required' });
    }
    connection.query('INSERT INTO kategori (nama_kategori) VALUES (?)', [nama_kategori], function(err, result) {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        res.status(201).json({ message: 'Kategori created', id: result.insertId });
    });
});

// POST create kategori
router.post('/', function(req, res) {
    var { nama_kategori } = req.body;
    if (!nama_kategori) {
        return res.status(400).json({ message: 'nama_kategori is required' });
    }
    connection.query('INSERT INTO kategori (nama_kategori) VALUES (?)', [nama_kategori], function(err, result) {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        res.status(201).json({ message: 'Kategori created', id: result.insertId });
    });
});

// PUT update kategori
router.put('/:id', function(req, res) {
    var { nama_kategori } = req.body;
    if (!nama_kategori) {
        return res.status(400).json({ message: 'nama_kategori is required' });
    }
    connection.query('UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?', [nama_kategori, req.params.id], function(err, result) {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Kategori not found' });
        }
        res.json({ message: 'Kategori updated' });
    });
});

// DELETE kategori
router.delete('/:id', function(req, res) {
    connection.query('DELETE FROM kategori WHERE id_kategori = ?', [req.params.id], function(err, result) {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Kategori not found' });
        }
        res.json({ message: 'Kategori deleted' });
    });
});

module.exports = router;
