# 🎬 Meta AI Video Generator

Web application modern untuk generate video menggunakan Meta AI API dengan antarmuka yang indah dan intuitif.

## ✨ Fitur

- 🎥 Generate video dari deskripsi teks menggunakan Meta AI
- 🎨 Pilihan style video (Realistic, Cinematic, Animated, Artistic)
- 📐 Berbagai pilihan resolusi (720p, 1080p, 4K)
- ⏱️ Durasi video yang dapat disesuaikan (1-10 detik)
- 💾 Download video hasil generate
- 🎯 UI/UX modern dan responsif
- 🌙 Dark mode design yang elegant
- ⚡ Fast dan efficient

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 atau lebih tinggi)
- npm atau yarn
- Meta AI API Key (opsional untuk demo mode)

### Instalasi

1. **Clone atau download repository ini**

2. **Install dependencies**
```bash
npm install
```

3. **Konfigurasi environment variables**
```bash
cp .env.example .env
```

Edit file `.env` dan tambahkan Meta AI API key Anda:
```env
META_AI_API_KEY=your_actual_api_key_here
META_AI_API_URL=https://api.meta.ai/v1/video/generate
PORT=3000
```

4. **Jalankan server**
```bash
npm start
```

Atau untuk development dengan auto-reload:
```bash
npm run dev
```

5. **Buka aplikasi di browser**
```
http://localhost:3000
```

## 📖 Cara Menggunakan

1. **Masukkan deskripsi video** - Jelaskan video yang ingin Anda generate
2. **Pilih durasi** - Tentukan panjang video (1-10 detik)
3. **Pilih resolusi** - Pilih kualitas video (720p, 1080p, atau 4K)
4. **Pilih style** - Pilih gaya visual video
5. **Klik "Generate Video"** - Tunggu proses generate selesai
6. **Download video** - Setelah selesai, download video Anda

## 🎯 Contoh Prompt

- "A serene sunset over a calm ocean with gentle waves"
- "A bustling city street at night with neon lights reflecting on wet pavement"
- "A majestic eagle soaring through mountain peaks at golden hour"
- "An underwater scene with colorful coral reefs and tropical fish"
- "A time-lapse of flowers blooming in a spring garden"

## 🛠️ Teknologi yang Digunakan

### Frontend
- HTML5
- CSS3 (Modern design dengan gradients dan animations)
- Vanilla JavaScript (ES6+)

### Backend
- Node.js
- Express.js
- Axios (untuk HTTP requests)
- CORS
- dotenv (environment variables)

## 📁 Struktur Project

```
meta-ai-video-generator/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # Frontend JavaScript
├── server.js           # Backend server
├── package.json        # Node.js dependencies
├── .env.example        # Environment variables template
├── .gitignore         # Git ignore file
└── README.md          # Documentation
```

## 🔧 Konfigurasi

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `META_AI_API_KEY` | Your Meta AI API key | - |
| `META_AI_API_URL` | Meta AI API endpoint | `https://api.meta.ai/v1/video/generate` |
| `PORT` | Server port | `3000` |

## 🎨 Customization

### Mengubah Warna Tema
Edit variabel CSS di `styles.css`:
```css
:root {
    --primary-color: #0084ff;
    --secondary-color: #00c6ff;
    --background: #0a0e27;
    /* ... */
}
```

### Menambah Style Video Baru
Edit dropdown di `index.html`:
```html
<option value="your-style">Your Style Name</option>
```

## 🔒 Security Notes

- ⚠️ Jangan commit file `.env` ke repository
- 🔐 Simpan API key dengan aman
- 🛡️ Gunakan HTTPS di production
- 🚫 Jangan expose API key di frontend

## 📝 Demo Mode

Jika `META_AI_API_KEY` tidak dikonfigurasi, aplikasi akan berjalan dalam demo mode:
- Server tetap berjalan
- Form dapat disubmit
- Response mock akan ditampilkan
- Berguna untuk testing UI/UX

## 🚀 Deployment

### Deploy ke Vercel
```bash
npm install -g vercel
vercel
```

### Deploy ke Heroku
```bash
heroku create your-app-name
git push heroku main
```

Jangan lupa set environment variables di platform hosting Anda!

## 🤝 Contributing

Contributions are welcome! Silakan:
1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Meta AI untuk API video generation
- Community untuk feedback dan contributions

## 📞 Support

Jika Anda mengalami masalah atau memiliki pertanyaan:
- Open an issue di GitHub
- Check dokumentasi Meta AI API
- Review konfigurasi environment variables

## 🎯 Roadmap

- [ ] Support untuk video lebih panjang
- [ ] History generasi video
- [ ] Share video ke social media
- [ ] Advanced editing options
- [ ] Multi-language support
- [ ] Video preview sebelum generate
- [ ] Batch generation

---

Made with ❤️ using Meta AI
