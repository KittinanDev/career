# Nuxt + NestJS Sales Suite

โปรเจกต์ Full-stack สำหรับนำเสนอลูกค้าสายรับทำเว็บไซต์

## Stack

- Frontend: Nuxt 3 (`apps/web`)
- Backend: NestJS (`apps/api`)
- Monorepo: npm workspaces

## Features

- หน้า Landing/Home สำหรับพรีเซนต์บริการ
- หน้า Services ดึงข้อมูลจาก API
- หน้า Portfolio ดึงข้อมูลจาก API
- หน้า Pricing สำหรับเสนอราคา
- หน้า Contact ส่ง lead เข้า API

## Run

```bash
npm install
npm run dev:api
npm run dev:web
```

- Frontend: http://localhost:3000
- Backend: http://localhost:4000

## API Endpoints

- `GET /services`
- `GET /portfolio`
- `POST /contact/lead`
- `GET /contact/lead`

## Notes

- สามารถเปลี่ยน API URL โดยตั้งค่า `NUXT_PUBLIC_API_BASE`
- ตัวอย่างนี้เก็บ lead ใน memory เพื่อเดโม ถ้าจะใช้จริงควรต่อฐานข้อมูล
