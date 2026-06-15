# Todo REST API

REST API สำหรับโปรแกรม To-do list — **Node.js + Express + TypeScript**
สถาปัตยกรรม **MVC + Repository pattern** เก็บข้อมูลแบบ **in-memory** (ไม่ต่อ database จริงตามโจทย์ แต่ออกแบบเผื่อต่อ DB ในอนาคต)

## ✨ Features

- CRUD ครบ (Create / Read / Update / Delete)
- Validation ด้วย **zod** → ตอบ `400` พร้อมรายละเอียด
- Centralized error handler + 404 handler (response รูปแบบเดียวกัน)
- **Swagger UI** ที่ `/docs`
- Unit + Integration test (**Jest + supertest**)
- พร้อม **Docker**

## 🧱 สถาปัตยกรรม (MVC + Repository)

```
Request → Route → Controller → Service → Repository(interface) → Store
```

- **Repository pattern**: service ผูกกับ `ITodoRepository` (async)
  ตอนนี้ใช้ `InMemoryTodoRepository`; วันหน้าต่อ DB จริง → เขียน impl ใหม่เสียบที่ `src/config/database.ts` โดยไม่ต้องแก้ service
- โครงสร้าง: `models/ repositories/ services/ controllers/ routes/ validators/ middlewares/ config/ docs/`

## 🚀 การใช้งาน

```bash
npm install
npm run dev        # dev (tsx watch) → http://localhost:3000
npm run build      # compile → dist/
npm start          # รันจาก dist/
npm test           # รัน jest
```

ตั้งค่า port ผ่าน `.env` (`PORT=3000`) — ดู `.env.example`

## 🔗 Endpoints

| Method | Path             | คำอธิบาย                                | สำเร็จ    |
| ------ | ---------------- | --------------------------------------- | --------- |
| GET    | `/health`        | health check                            | 200       |
| GET    | `/api/todos`     | list ทั้งหมด (filter `?completed=true`) | 200       |
| GET    | `/api/todos/:id` | ดูตัวเดียว                              | 200 / 404 |
| POST   | `/api/todos`     | สร้างใหม่ `{ title, completed? }`       | 201 / 400 |
| PUT    | `/api/todos/:id` | แทนที่ทั้งก้อน `{ title, completed }`   | 200 / 404 |
| PATCH  | `/api/todos/:id` | แก้บางส่วน `{ title?, completed? }`     | 200 / 404 |
| DELETE | `/api/todos/:id` | ลบ                                      | 204 / 404 |

ดู/ลองยิง API ได้ที่ **http://localhost:3000/docs** (Swagger)

## 📦 ตัวอย่าง curl

```bash
curl -X POST localhost:3000/api/todos -H 'Content-Type: application/json' -d '{"title":"buy milk"}'
curl localhost:3000/api/todos
curl "localhost:3000/api/todos?completed=true"
curl -X PATCH localhost:3000/api/todos/<id> -H 'Content-Type: application/json' -d '{"completed":true}'
curl -X DELETE localhost:3000/api/todos/<id> -i
```

## 🐳 Docker

```bash
docker compose up --build      # → http://localhost:3000
```

> service `db` ใน `docker-compose.yml` คอมเมนต์ไว้ เผื่อวันหน้าต่อ DB จริง

## 🗄️ หมายเหตุเรื่องข้อมูล

ข้อมูลเก็บใน memory → **หายเมื่อ restart**
ชั้น Repository ทำให้เปลี่ยนไปใช้ DB จริงได้โดยแก้ที่เดียว (`src/config/database.ts`)
