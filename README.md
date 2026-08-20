# Yuri Birthday Visual Novel — V3.2

เว็บวันเกิดแบบ Anime Visual Novel สำหรับ Birthday P ที่ชอบแนว Yuri ออกแบบให้ใช้กับ GitHub Pages และรองรับมือถือ/คอม

## ⚠️ ต้องทำก่อน Deploy (1 นาที)

เปิด `index.html` แล้วแทนที่ `https://USERNAME.github.io/REPO/` ทั้ง 3 จุด (`og:url`, `og:image`, `twitter:image`) ด้วย URL จริงของคุณ
ถ้าไม่แก้ ตอนส่งลิงก์ทาง LINE / Facebook จะไม่ขึ้นรูป preview เพราะ crawler อ่าน path สัมพัทธ์ไม่ได้

## เปลี่ยนจาก V3 Ultimate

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

## Personalize โดยไม่แก้โค้ด

```text
https://USERNAME.github.io/REPO/?name=ชื่อเพื่อน&from=ชื่อคุณ
https://USERNAME.github.io/REPO/?name=ชื่อเพื่อน&from=ชื่อคุณ&date=2026-08-25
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
