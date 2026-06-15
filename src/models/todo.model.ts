/**
 * Todo data model (พิมพ์เขียวข้อมูล — ไม่มี logic)
 * เก็บแบบ in-memory ผ่าน Repository (ดู repositories/) — ไม่ต่อ DB จริง
 */
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
}

/** ข้อมูลตอนสร้างใหม่ (ยังไม่มี id/timestamp) */
export interface NewTodo {
  title: string;
  completed?: boolean;
}

/** ข้อมูลตอนแก้ไข (อัปเดตบางส่วนได้) */
export interface UpdateTodo {
  title?: string;
  completed?: boolean;
}
