# Kie.ai Music Generator Web

Web sederhana untuk generate musik AI via Kie.ai (Suno API wrapper).

## Setup
1. Buat API key baru di https://kie.ai/api-key (jangan pakai yang lama!).
2. Deploy ke Netlify:
   - Push repo ini ke GitHub.
   - Di Netlify: Add new site → Import Git repo → Connect.
3. Tambah Environment Variables di Netlify (Site settings > Environment variables):
   - `KIE_API_KEY`: Bearer token kamu (wajib!).
   - `CALLBACK_URL`: https://your-site-name.netlify.app/.netlify/functions/callback (ganti your-site-name dengan nama site Netlify kamu).
4. Redeploy (atau auto dari push).

## Cara Pakai
- Buka site Netlify.
- Isi prompt, style, dll.
- Klik Generate → tunggu polling (20 detik interval).
- Saat status SUCCESS, audio muncul.

## Catatan
- Generate asynchronous → pakai polling (record-info).
- callBackUrl wajib → handler callback hanya return 200 (minimal).
- File audio expire 14 hari di Kie.ai.
- Biaya: credits Kie.ai (murah ~$0.06 per gen).
- Untuk multiple tracks: sekarang ambil track pertama saja.

Happy generating! 🎶
