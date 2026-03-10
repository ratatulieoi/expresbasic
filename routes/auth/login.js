var express = require('express');
var router = express.Router();
const jwt = require('jsonwebtoken');
const connection = require('../../config/database');

const secretKey = process.env.JWT_SECRET || 'kunciRahasiaYangSama';

router.post('/', (req, res) => {
    const { username, password } = req.body;

    connection.query('SELECT * FROM users WHERE username = ?', [username], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Server Error' });
        }
        if (results.length === 0) {
            return res.status(401).json({ error: 'Gagal masuk' });
        }

        const user = results[0];

        if (user.password !== password) {
            return res.status(401).json({ error: 'Kata sandi salah' });
        }

        if (user.token) {
            const token = user.token;
            res.json({ token });
        } else {
            const payload = { userId: user.id, username };
            const token = jwt.sign(payload, secretKey);

            const updateTokenQuery = 'UPDATE users SET token = ? WHERE id = ?';
            connection.query(updateTokenQuery, [token, user.id], (err, updateResult) => {
                if (err) {
                    return res.status(500).json({ error: 'Server Error' });
                }
                res.json({ token });
            });
        }
    });
});

module.exports = router;
