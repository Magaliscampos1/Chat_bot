const express = require('express');
const path = require('path');

const app = express();
// Cambiado a 8080 porque el 3000 está ocupado
const PORT = process.env.PORT || 8080;

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, 'public')));
// Configurar parser de JSON
app.use(express.json());

// Proxy hacia la API de DeepSeek
app.post('/api/chat', async (req, res) => {
    try {
        const { apiKey, messages } = req.body;
        
        if (!apiKey) {
            return res.status(400).json({ error: 'Falta la clave de DeepSeek (APIKEY)' });
        }

        const response = await fetch('https://api.deepseek.com/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: messages
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Error de DeepSeek: ${response.status} ${errorText}`);
        }

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Error en /api/chat:', error.message);
        res.status(500).json({ error: error.message || 'Error interno del servidor' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
