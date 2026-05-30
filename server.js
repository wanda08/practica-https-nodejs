const https = require('https');
const fs = require('fs');
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Servidor HTTPS funcionando correctamente 🔐');
});

https.createServer(
    {
        key: fs.readFileSync('server.key'),
        cert: fs.readFileSync('server.cert')
    },
    app
).listen(8443, () => {
    console.log('Servidor HTTPS en https://localhost:8443');
});