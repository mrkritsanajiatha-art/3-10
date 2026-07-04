# SmartClass 3/10 — ระบบเก็บคะแนนนักเรียน

ระบบเก็บคะแนนแบบแข่งขันเป็นกลุ่มสำหรับห้อง 3/10 (Vanilla HTML/CSS/JS + Supabase)

## หน้าเว็บ
| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | ตรวจสอบ session แล้วพาไปหน้าที่ถูกต้อง |
| `register.html` | ลงทะเบียนนักเรียน + เลือกกลุ่ม (โชว์ที่ว่าง) |
| `login.html` | เข้าสู่ระบบด้วยชื่อผู้ใช้ + รหัสผ่าน |
| `profile.html` | QR ส่วนตัว, คะแนนตัวเอง, คะแนนกลุ่ม, อันดับ |
| `leaderboard.html` | อันดับคะแนนรวมทุกกลุ่ม |
| `score.html` | หน้าครูให้คะแนน (+5/−5) เปิดจากการสแกน QR |
| `admin.html` | หน้าครู: สแกน QR + รายชื่อนักเรียนทั้งหมด |

## บัญชีครู (Admin) — ⚠️ เปลี่ยนรหัสทันที
- **ชื่อผู้ใช้:** `teacher`
- **รหัสผ่านชั่วคราว:** `Wsk310#Teacher-7Fq2Rb`

เปลี่ยนรหัสได้ที่ Supabase Dashboard → Authentication → Users → `teacher@wsk310.com` → Reset/Update password.

## ความปลอดภัย
- คะแนนแก้ได้ผ่าน RPC `adjust_score` เท่านั้น ซึ่งเช็คสิทธิ์ admin ฝั่ง server
- ตาราง `students` ไม่มี policy สำหรับ INSERT/UPDATE/DELETE → นักเรียนแก้คะแนนตัวเองไม่ได้แม้เปิด DevTools
- anon key เปิดเผยได้ปลอดภัยเพราะเปิด RLS ครบทุกตาราง

## Deploy บน GitHub Pages
โค้ดถูก push ไปที่ repo แล้ว เหลือเปิด Pages:
1. ไปที่ **Settings → Pages** ของ repo `mrkritsanajiatha-art/3-10`
2. **Source:** เลือก branch `main` โฟลเดอร์ `/ (root)` แล้วกด Save
3. รอสักครู่ เว็บจะขึ้นที่ **https://mrkritsanajiatha-art.github.io/3-10/**

> QR code ฝังลิงก์ตาม `BASE_URL` ใน `config.js` — ต้องตรงกับ URL ที่ deploy จริง
