const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.text());

let devices = {};

// RECEBER DADOS DO APARELHO
app.post('/api/emergency', (req, res) => {
    try {
        let data = req.body;

        if (typeof data === 'string') {
            data = JSON.parse(data);
        }

        const deviceId = data.deviceId;

        if (!deviceId) {
            return res.status(400).json({ error: "deviceId ausente" });
        }

        if (!devices[deviceId]) {
            devices[deviceId] = {};
        }

        // Atualizações
        if (data.mode !== undefined) {
            devices[deviceId].mode = data.mode;
        }

        if (data.lat !== undefined) {
            devices[deviceId].lat = data.lat;
            devices[deviceId].lng = data.lng;
            devices[deviceId].locationType = data.locationType;
        }

        if (data.battery !== undefined) {
            devices[deviceId].battery = data.battery;
        }

        devices[deviceId].lastUpdate = Date.now();

        console.log("Atualização:", deviceId, devices[deviceId]);

        res.json({ status: "ack" });

    } catch (err) {
        console.log("Erro:", err.message);
        res.status(200).json({ status: "ok" });
    }
});

// CONSULTA
app.get('/api/device/:id', (req, res) => {
    const id = req.params.id;
    res.json(devices[id] || {});
});

app.listen(3000, '0.0.0.0', () => {
    console.log("Servidor rodando na porta 3000");
});
