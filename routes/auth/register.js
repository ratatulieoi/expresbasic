var express = require('express');
var router = express.Router();
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const connection = require('../../config/database');

const secretKey = process.env.JWT_SECRET || 'kunciRahasiaYangSama';

router.post('/', [
    body('username').notEmpty().withMessage('Username harus diisi'),
    body('password').notEmpty().withMessage('Password harus diisi'),
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array() });
    }

    const { username, password } = req.body;

    const checkUserQuery = 'SELECT * FROM users WHERE username = ?';
    connection.query(checkUserQuery, [username], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Server Error' });
        }
        if (results.length > 0) {
            return res.status(409).json({ error: 'Pengguna sudah terdaftar' });
        }

        const insertUserQuery = 'INSERT INTO users (username, password) VALUES (?, ?)';
        connection.query(insertUserQuery, [username, password], (err, results) => {
            if (err) {
                return res.status(500).json({ error: 'Server Error' });
            }

            const payload = { userId: results.insertId, username };
            const token = jwt.sign(payload, secretKey);

            const updateTokenQuery = 'UPDATE users SET token = ? WHERE id = ?';
            connection.query(updateTokenQuery, [token, results.insertId], (err, results) => {
                if (err) {
                    return res.status(500).json({ error: 'Server Error' });
                }
                res.json({ token });
            });
        });
    });
});

module.exports = router;
