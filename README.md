# CyCore | ProWebApp

เว็บร้านขายอุปกรณ์คอมพิวเตอร์และจัดสเปกคอม ลูกค้าเลือกสินค้า จัดชุดอุปกรณ์ ใส่ตะกร้า และดูประวัติคำสั่งซื้อของตนเอง ผู้ดูแลจัดการแค็ตตาล็อกในหน้า `/admin-part` และดูคำสั่งซื้อทั้งหมดได้

| ส่วน | เทคโนโลยีและหน้าที่ |
| --- | --- |
| [src/](src/) | Vue 3, Vuetify, Materio และ Vite สำหรับหน้าเว็บ |
| [server/](server/) | Express และ MySQL สำหรับแค็ตตาล็อกผ่าน `/parts` กับ `/categories` |
| [functions/](functions/) | Firebase Cloud Functions และสคริปต์กำหนดสิทธิ์ Admin |
| [firestore.rules](firestore.rules) | กฎของ Cloud Firestore ที่เก็บคำสั่งซื้อ |

## เริ่มต้นบน Windows

เตรียม Node.js, npm, MySQL และ Java สำหรับ Firebase Emulator Suite ตัว Firebase Functions ระบุ Node.js 20 ใน [package.json](functions/package.json)

```powershell
git clone https://github.com/chanthawat2018-17/ProWebApp.git
Set-Location ProWebApp
npm ci
npm --prefix server ci
npm --prefix functions ci
Copy-Item .env.example .env
Copy-Item server/.env.example server/.env
```

- `.env` ที่รากโปรเจกต์ใช้ `VITE_API_URL` ค่าเริ่มต้นชี้ไปที่ `http://localhost:3000`
- `server/.env` ใช้ตั้งค่า host, port, ชื่อฐานข้อมูล และบัญชี MySQL ให้ตรงกับเครื่อง
- API ต้องใช้ตาราง `part` และ `categories` จากฐานข้อมูลเดิม โปรเจกต์นี้ไม่มีไฟล์ SQL สำหรับสร้างตาราง ให้เตรียมฐานข้อมูลจากชุดข้อมูลของโปรเจกต์ก่อนทดสอบแค็ตตาล็อก ดูชื่อตารางและคีย์ที่ API ใช้ได้จาก [server/models/](server/models/)

เปิด PowerShell สามหน้าต่างที่รากโปรเจกต์ แล้วรันคำสั่งละหน้าต่าง

| คำสั่ง | บริการ |
| --- | --- |
| `npm run api` | REST API ที่ `http://localhost:3000` |
| `npx firebase-tools emulators:start --only auth,firestore,functions` | Auth, Firestore และ Functions Emulator โดยมี Emulator UI ที่ `http://127.0.0.1:4000` |
| `npm run dev` | หน้าเว็บที่ `http://localhost:5173` |

เปิดหน้าเว็บผ่าน `localhost` หรือ `127.0.0.1` เพื่อให้แอปเชื่อมต่อ Auth และ Firestore Emulator ส่วน `npm run firebase` เป็นคำสั่งเดิมสำหรับรอบที่ใช้ข้อมูล Emulator ใน `db/`

## ตั้งสิทธิ์ Admin ใน Emulator

สมัครบัญชีผ่านหน้าเว็บก่อน แล้วรันจากรากโปรเจกต์ด้วยอีเมลของบัญชีทดสอบ

```powershell
$env:FIREBASE_AUTH_EMULATOR_HOST = '127.0.0.1:9099'
node functions/setAdmin.js admin@example.com
```

ออกจากระบบแล้วเข้าสู่ระบบอีกครั้งเพื่อโหลดสิทธิ์ใหม่
