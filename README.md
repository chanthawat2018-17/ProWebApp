# CyCore — ร้านขายอุปกรณ์คอมพิวเตอร์ + จัดสเปกคอม

Vue 3 + Vuetify (เทมเพลต Materio) · Firebase Auth/Firestore (คำสั่งซื้อ) · Express + MySQL (สินค้า/หมวดหมู่)

## โครงสร้าง
| โฟลเดอร์ | หน้าที่ |
|---|---|
| `src/` | หน้าเว็บ (Vite) |
| `server/` | REST API สินค้า/หมวดหมู่ (`/parts`, `/categories`) ต่อ MySQL |
| `functions/` | Cloud Functions (`setRole`) + สคริปต์ตั้ง admin |
| `db/` | ข้อมูล Firebase emulator |

## รันบนเครื่อง
```bash
npm install
cp .env.example .env                 # VITE_API_URL
cp server/.env.example server/.env   # ค่า MySQL
npm --prefix server install
npm --prefix functions install

npm run api        # REST API  http://localhost:3000
npm run firebase   # Auth/Firestore emulator (UI http://127.0.0.1:4000)
npm run dev        # หน้าเว็บ  http://localhost:5173
```

## สิทธิ์ผู้ใช้
- ลูกค้า: ดู/ซื้อสินค้า, ดูประวัติคำสั่งซื้อ **ของตัวเอง**
- admin: หน้า `/admin-part`, ดู/ล้างคำสั่งซื้อทั้งหมด
- ตั้ง admin คนแรก (emulator):
  ```bash
  cd functions
  set FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099   # PowerShell: $env:FIREBASE_AUTH_EMULATOR_HOST="127.0.0.1:9099"
  node setAdmin.js you@mail.com
  ```
  แล้วออกจากระบบ-เข้าใหม่
