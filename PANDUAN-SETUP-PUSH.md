# Panduan Setup Push Notification (FCM + Vercel Gratis)

Paket ini membuat notifikasi chat **tetap masuk ke HP/laptop meski browser ditutup**, 100% gratis tanpa perlu upgrade ke Firebase Blaze.

## Isi Folder
- `index.html` — Web dashboard & chat utama (terhubung Firestore + PWA + FCM)
- `firebase-messaging-sw.js` — Service Worker penerima notifikasi saat web tertutup
- `manifest.json`, `icon-192.png`, `icon-512.png` — Agar bisa di-install ke layar utama HP (PWA)
- `api/send-push.js` — Vercel Serverless Function pengirim push notification
- `package.json` & `vercel.json` — Konfigurasi otomatis untuk Vercel

## Langkah Setup (Cukup 1 Kali)

### 1. Ambil VAPID Key di Firebase Console
1. Buka Firebase Console → pilih project **sistem-himapsi**.
2. Klik ikon ⚙️ **Project settings** → tab **Cloud Messaging**.
3. Gulir ke bagian **Web configuration** → **Web Push certificates** → klik **Generate key pair**.
4. Salin kuncinya, lalu tempel di `index.html` menggantikan tulisan:
   ```js
   const FCM_VAPID_KEY = "GANTI_DENGAN_VAPID_KEY_FIREBASE";
   ```

### 2. Perbarui Firestore Rules
Buka **Firestore Database → tab Rules**, lalu ganti dan klik **Publish**:
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /himapsi_state/{docId} {
      allow read, write: if true;
    }
    match /himapsi_channels/{channel}/messages/{msgId} {
      allow read, create, update, delete: if true;
    }
    match /himapsi_fcm_tokens/{tokenId} {
      allow read, write: if true;
    }
  }
}
```

### 3. Upload ke GitHub & Deploy ke Vercel
1. Upload seluruh isi folder `himapsi-vercel` ini ke repositori GitHub (pastikan `index.html` dan folder `api/` berada di root repo).
2. Di Vercel, **Add New Project** → impor repo GitHub tersebut.
3. Sebelum klik Deploy, buka bagian **Environment Variables** dan tambahkan:
   - **Key:** `FIREBASE_SERVICE_ACCOUNT`
   - **Value:** seluruh isi file JSON dari Firebase Console → **Project settings → Service accounts → Generate new private key**.
4. Klik **Deploy**.

### 4. Cara Mengaktifkan di HP / Laptop
1. Buka link Vercel Anda (`https://...vercel.app`).
2. *(Disarankan di HP)*: Tekan menu browser → **Tambahkan ke layar utama / Install app**.
3. Login dengan PIN BPH atau divisi → masuk ke menu **Chat** → klik tombol **Aktifkan Notif** → pilih **Izinkan**.
4. Selesai! Pesan baru dari BPH atau divisi lain akan langsung mengirim notifikasi meski browser ditutup.
