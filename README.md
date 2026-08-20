# Yuri Birthday Visual Novel — V3.9

เว็บวันเกิดแบบ Anime Visual Novel สำหรับ P ที่ชอบแนว Yuri ออกแบบให้ใช้กับ GitHub Pages และรองรับมือถือ/คอม

## ⚠️ ต้องทำก่อน Deploy (1 นาที)

เปิด `index.html` แล้วแทนที่ `https://USERNAME.github.io/REPO/` ทั้ง 3 จุด (`og:url`, `og:image`, `twitter:image`) ด้วย URL จริงของคุณ
ถ้าไม่แก้ ตอนส่งลิงก์ทาง LINE / Facebook จะไม่ขึ้นรูป preview เพราะ crawler อ่าน path สัมพัทธ์ไม่ได้

## เปลี่ยนจาก V3.9

**V3.9 — รูปของขวัญเต็มภาพ**
- ย่อรูปคำสั่งซื้อให้เห็นครบทั้งภาพในหน้า Gift Reveal โดยไม่ครอป
- จำกัดความสูงตามหน้าจออัตโนมัติทั้งคอมและมือถือ
- แตะรูปเพื่อเปิด Viewer เต็มจอแบบ contain เห็นครบทั้งภาพ
- แตะพื้นหลังของ Viewer เพื่อปิดได้




**เพิ่มใน V3.7 — Final Episode**
- Gift Reveal เต็มฉาก: แตะกล่อง 2 ครั้งเพื่อแกะริบบิ้นและเปิดฝา พร้อมแสง/หัวใจ/เอฟเฟกต์
- Final Message จากคนให้ แสดงหลังเปิดกล่อง และแก้ข้อความได้ผ่าน `?message=`
- Ending Theme พิเศษแบบ Web Audio: BGM เดิม fade out แล้วเปลี่ยนเป็นเมโลดี้ตอน Ending / Gift / Credits
- Anime End Credits แบบเลื่อนจริง: P, Yuna, Aki, Route และชื่อคนให้
- หน้าแรกแถบของขวัญเปลี่ยนสถานะ `LOCKED → OPEN → OPENED`
- แก้ HTML ปิดแท็กของปุ่ม Gift teaser / key hint ให้ถูกต้อง

**เพิ่มใน V3.5**
- แถบ “มีของขวัญจริงรอ P อยู่ด้วย” กดได้แล้ว
- ถ้ายังไม่จบเรื่อง จะขึ้นข้อความ: “ยังเปิดไม่ได้นะ รอถึงตอนจบก่อน 💗”
- ถ้าจบแล้ว กดจากหน้าแรกเพื่อเปิดฉากของขวัญจริงได้ทันที
- ปรับแถบของขวัญให้มีสถานะปุ่มและโฟกัสคีย์บอร์ดชัดขึ้น

**บั๊กที่แก้**
- กด Space / ปัดจอที่หน้าแรก ไม่รีเซ็ตเซฟรอบเดิมอีกแล้ว (เดิม `advance()` เรียก New Game ทันที)
- `save()` ครอบ try/catch แล้ว — iOS Private Mode หรือ storage เต็มไม่ทำให้เกมค้าง (จะขึ้น `AUTO SAVE · OFF` แทน)
- คีย์ลัด M / G / A / F ใช้ได้จริงแล้ว (เดิมโดน `closest('button')` บล็อกหลังกดปุ่มแรก) + เพิ่ม `L` = Backlog
- กัน `finishLoading()` ทำงานซ้ำจาก timeout 4.2s
- `roundRect` fallback วาดมุมโค้งได้จริงบนเบราว์เซอร์เก่า
- ลบ `hero.jpg` ที่ไม่ถูกใช้ (แต่เดิมถูก precache 232KB)

**มือถือ / UX**
- แตะตรงไหนก็ได้เพื่อไปต่อ (แตะครั้งแรกจบ typing, ครั้งถัดไปไปต่อ) ไม่ต้องเล็งปุ่ม "ต่อ ▶"
- BGM เริ่มเล่นอัตโนมัติตอนกด "เริ่มเรื่องใหม่" / "เล่นต่อ" ซึ่งเป็น user gesture อยู่แล้ว
- หัวใจลับกระจายไป 7 ฉาก และสุ่มตำแหน่ง + มี hint ครั้งเดียวตอนเจอฉากแรก (เดิมมีฉากเดียว กดผ่าน = หมดสิทธิ์ Secret Ending รอบนั้น)
- ปุ่มตัวเลือกไม่โชว์ "BOND +2 / +1" แล้ว เหลือแค่ ♡ — ไม่เฉลยคำตอบที่ "ถูก"
- เพิ่ม Auto Play, ปรับความเร็วข้อความ 4 ระดับ, slider เสียง BGM, Backlog บทสนทนา (เก็บใน `yuriBirthdayPrefs` แยกจากเซฟ)

**ขนาด / โหลด — 3.9MB → 2.5MB**
- CG + portrait + final เป็น WebP ทั้งหมด
- `icon-512.png` 553KB → 141KB, `icon-192.png` 86KB → 24KB, og-cover ย่อเป็น 1200×675
- `sw.js` เขียนใหม่: precache แค่ shell (~70KB) ส่วนภาพ/เสียง cache ตอนใช้จริง — ไม่กินเน็ต 3.5MB ตอนเปิดครั้งแรก
- HTML เป็น network-first แล้ว → deploy ใหม่ เพื่อนที่เคยเปิดจะเห็นของใหม่ทันที (เดิม cache-first + cache name คงที่ = ติดของเก่าถาวร)
- CG Gallery ใช้ `loading="lazy"`, parallax throttle ด้วย rAF

**แชร์ลิงก์**
- `og:url` / `og:image` เป็น URL เต็ม + `og:image:width/height`, `twitter:card`, `og:locale`
- `robots: noindex,nofollow` — เว็บส่วนตัวไม่ต้องให้ Google เก็บ
- manifest มี icon `purpose:"maskable"` แล้ว (ไอคอน Android ไม่เป็นกรอบขาว) + `id`, `lang`, `orientation`
- Ending Card ใช้ `final.webp` ตอน Secret Ending, crop แบบ cover ไม่ยืดภาพ, และย่อฟอนต์อัตโนมัติเมื่อชื่อยาว

**เนื้อเรื่อง — Route แตกจริงแล้ว**
- แต่ละ Route มีย่อหน้าเฉพาะใน "จดหมายลับ" คนละแบบ
- Ending มีหัวข้อ + "บรรทัดสุดท้ายของเส้นนี้" เฉพาะ Route (เดิม 3 เส้นจบข้อความเดียวกันเป๊ะ ต่างแค่ชื่อ pill)
- After Story บอกว่าเหลืออีกกี่ Route และเปลี่ยนบทพูดตามเส้นที่เพิ่งจบ
- แก้ข้อความทั้งหมดได้ที่ `ROUTE_FLAVOR` ด้านบนของ `script.js` (letter / ending / after / endTitle)


## 🎁 ของขวัญจริง — เพิ่มใน V3.4

- หน้าแรกมีแถบแจ้งชัดเจนว่า **มีของขวัญจริง 1 ชิ้นรอ P อยู่**
- หลังเปิด Mystery Gift จะมีการ์ด `REAL GIFT · LOCKED` เพื่อบอกว่ายังมีเซอร์ไพรส์ต่อ
- หลัง Ending ปุ่มหลักจะเปลี่ยนเป็น **เปิดของขวัญจริง 🎁**
- มีฉาก `REAL GIFT UNLOCKED` พร้อมกล่องของขวัญแบบ animation และข้อความให้ P มองหาของขวัญจริง
- เพิ่ม Scene Select: `🎁 Real Gift` และ Achievement: `Real Gift`

## Personalize โดยไม่แก้โค้ด

```text
https://USERNAME.github.io/REPO/?name=ชื่อเพื่อน&from=ชื่อคุณ
https://USERNAME.github.io/REPO/?name=ชื่อเพื่อน&from=ชื่อคุณ&date=2026-08-25
https://USERNAME.github.io/REPO/?name=P&from=ชื่อคุณ&message=ข้อความพิเศษถึง P
```

## GitHub Pages

1. สร้าง Repository ใหม่
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ไว้ที่ root ของ repo
3. **Settings → Pages** → Source: Deploy from a branch → `main` / `/ (root)` → Save
4. แก้ URL ใน `index.html` ตามหัวข้อบนสุด

PWA / ไมโครโฟน / Service Worker ทำงานได้เพราะ GitHub Pages เป็น HTTPS

## คีย์ลัดบนคอม

`Enter` `Space` `→` ไปต่อ · `←` ย้อน · `M` เพลง · `G` Gallery · `A` Achievement · `L` Backlog · `F` เต็มจอ · `Esc` ปิด Modal

## Secret Ending

Bond ≥ 8 + เจอหัวใจลับ (โผล่สุ่มใน 7 ฉาก) — ปลดล็อก Secret CG + Secret Message

## โครงสร้าง

```text
├── index.html
├── style.css
├── script.js          ← ROUTE_FLAVOR อยู่บนสุด แก้ข้อความ Route ที่นี่
├── manifest.webmanifest
├── sw.js
└── assets/  (webp CG ×8, final.webp, portrait ×2, og-cover.jpg, bgm.mp3, icons ×4)
```


## V3.7 — Real Gift Lock + Order Image
- เพิ่มภาพคำสั่งซื้อจริง `assets/real-gift-order.png` ในฉากหลังเปิดกล่อง
- ของขวัญถูกล็อกด้วย `realGiftUnlocked` แยกจาก Save/Ending เก่า
- Save จากเวอร์ชันก่อนจะถูก re-lock ของขวัญหนึ่งครั้ง เพื่อป้องกันเปิดได้ทันที
- ต้องผ่าน Secret Letter → Ending ตามลำดับในรอบจริง จึงปลดล็อก Real Gift
- Scene Select และการกดแถบหน้าแรกไม่สามารถข้ามล็อกได้

## V3.9 — Order Image Visibility Fix
- หลังเปิดกล่อง รูปคำสั่งซื้อจะโผล่ทันทีเหนือ Final Message ไม่ต้องเลื่อนหา
- Auto-scroll ไปยังรูปของขวัญหลังเปิดกล่อง
- แตะรูปเพื่อเปิดดูเต็มจอ
- เพิ่ม image retry กรณี iPhone โหลดรูปพลาดครั้งแรก
- precache `assets/real-gift-order.png` และเปลี่ยน CSS/JS เป็น network-first เพื่อไม่ติดไฟล์เก่าบน GitHub Pages
