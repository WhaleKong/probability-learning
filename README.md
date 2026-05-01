# Probability Learning Website

Static SPA สำหรับเรียน Probability สำหรับ Quant Trader เนื้อหาเป็นภาษาไทยและคงศัพท์เทคนิคภาษาอังกฤษตามมาตรฐานสากล

## Requirements

- Node.js 20.x ขึ้นไป
- npm

## Run Locally

```bash
npm install
npm run dev
```

เปิด `http://localhost:5173`

## Build

```bash
npm run build
npm run preview
```

ผลลัพธ์สำหรับ deploy อยู่ใน `dist/`

## Project Structure

- `src/lib/curriculum.ts` เป็น source of truth ของ sections และ lessons ทั้งหมด
- `src/content/**/*.mdx` เป็นเนื้อหาบทเรียนที่ render ผ่าน MDX
- `src/lib/progress.ts` จัดการ progress และ quiz result ใน `localStorage`
- `src/lib/theme.ts` จัดการ theme preference ใน `localStorage`
- `src/routes.tsx` generate routes จาก section list

## Add a New Lesson

1. เพิ่ม entry ใน `src/lib/curriculum.ts`
   - ตั้ง `section`, `slug`, `order`, `estimatedMinutes`
   - ตั้ง `status: "available"` เมื่อมี MDX แล้ว
   - ใช้ `status: "coming-soon"` ถ้ายังไม่พร้อมเผยแพร่
2. สร้างไฟล์ MDX ที่ `src/content/<section>/<slug>.mdx`
3. ใส่ frontmatter ให้ตรงกับ curriculum
4. เขียนเนื้อหาและใส่ `<Quiz questions={[...]} />` ท้ายบท
5. รัน `npm run typecheck` และ `npm run build`

## Deploy

ใช้ static host ได้ทันที เช่น Netlify, Vercel, Cloudflare Pages, GitHub Pages หรือ S3 โดยตั้ง build command เป็น:

```bash
npm run build
```

และ publish directory เป็น:

```text
dist
```

สำหรับ Netlify มี `public/_redirects` เพื่อ fallback SPA route ทั้งหมดกลับไปที่ `index.html`
