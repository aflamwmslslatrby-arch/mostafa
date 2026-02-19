 // اسم الملف: server.js
const express = require('express');
const { ExpressPeerServer } = require('peer');
const app = express();
const server = require('http').createServer(app);

// إعداد السيرفر
const peerServer = ExpressPeerServer(server, {
    path: '/',
    allow_discovery: true
});

app.use('/', peerServer);

// تشغيل السيرفر
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log('السيرفر شغال على port:', PORT);
});