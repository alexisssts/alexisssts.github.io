require('dotenv').config();
const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const REPLICATE_TOKEN = process.env.REPLICATE_API_TOKEN;
const REPLICATE_BASE_URL = 'https://api.replicate.com/v1';

if (!REPLICATE_TOKEN) {
  console.warn('[warn] REPLICATE_API_TOKEN is not set. API calls will fail until set.');
}

app.use(express.json({ limit: '1mb' }));

// Serve static files (index.html at root)
app.use(express.static(path.join(__dirname)));

function authHeaders() {
  return {
    'Authorization': `Token ${REPLICATE_TOKEN}`,
    'Content-Type': 'application/json'
  };
}

// Create prediction
app.post('/api/generate', async (req, res) => {
  try {
    const { provider, prompt, preferences } = req.body || {};
    if (provider !== 'replicate') {
      return res.status(400).json({ error: 'Provider tidak didukung. Gunakan "replicate".' });
    }
    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ error: 'Prompt wajib diisi.' });
    }
    if (!REPLICATE_TOKEN) {
      return res.status(500).json({ error: 'Server belum dikonfigurasi REPLICATE_API_TOKEN' });
    }

    // Build input. Keep minimal to avoid validation errors.
    const input = { prompt: prompt.trim() };
    if (preferences && typeof preferences.seed === 'number') {
      input.seed = preferences.seed;
    }

    const url = `${REPLICATE_BASE_URL}/models/meta/emu-video/predictions`;
    const response = await fetch(url, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ input })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.detail || 'Gagal membuat prediction' });
    }

    return res.status(201).json({ id: data.id, status: data.status });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Terjadi kesalahan internal' });
  }
});

// Get prediction status
app.get('/api/predictions/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (!REPLICATE_TOKEN) {
      return res.status(500).json({ error: 'Server belum dikonfigurasi REPLICATE_API_TOKEN' });
    }

    const url = `${REPLICATE_BASE_URL}/predictions/${encodeURIComponent(id)}`;
    const response = await fetch(url, { headers: { 'Authorization': `Token ${REPLICATE_TOKEN}` } });
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data?.detail || 'Gagal mengambil prediction' });
    }

    return res.json({ id: data.id, status: data.status, output: data.output, error: data.error, logs: data.logs });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Terjadi kesalahan internal' });
  }
});

// Cancel prediction
app.delete('/api/predictions/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (!REPLICATE_TOKEN) {
      return res.status(500).json({ error: 'Server belum dikonfigurasi REPLICATE_API_TOKEN' });
    }
    const url = `${REPLICATE_BASE_URL}/predictions/${encodeURIComponent(id)}/cancel`;
    const response = await fetch(url, { method: 'POST', headers: { 'Authorization': `Token ${REPLICATE_TOKEN}` } });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      return res.status(response.status).json({ error: data?.detail || 'Gagal membatalkan prediction' });
    }
    return res.status(204).end();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Terjadi kesalahan internal' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
