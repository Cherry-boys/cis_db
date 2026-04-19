const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Nastavení připojení k tvému Postgresu
const pool = new Pool({
    user: 'dominikmelka',
    host: 'localhost',
    database: 'cisalfa',
    password: '', // Pokud jsi v Postgres.app nenastavoval heslo, nech prázdné
    port: 5433,   // Tvůj specifický port
});

// Cesta (endpoint), kam bude frontend posílat číslo
app.get('/hledat/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM inventory WHERE cislo = $1', [id]);

        if (result.rows.length > 0) {
            res.json(result.rows[0]); // Pošleme nalezený předmět
        } else {
            res.status(404).json({ error: 'Materiál nenalezen' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Chyba serveru' });
    }
});

app.listen(4000, () => {
    console.log('Backend běží na http://localhost:4000');
});