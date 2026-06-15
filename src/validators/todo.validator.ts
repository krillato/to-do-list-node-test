import { z } from "zod";

/** POST /api/todos — สร้างใหม่ (title จำเป็น) */
export const createTodoSchema = z.object({
  title: z.string().trim().min(1, "title ห้ามว่าง").max(200, "title ยาวเกิน 200 ตัว"),
  completed: z.boolean().optional(),
});

/** PUT /api/todos/:id — แทนที่ทั้งก้อน */
export const replaceTodoSchema = z.object({
  title: z.string().trim().min(1, "title ห้ามว่าง").max(200),
  completed: z.boolean(),
});

/** PATCH /api/todos/:id — แก้บางส่วน (อย่างน้อย 1 field) */
export const updateTodoSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    completed: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "ต้องส่งอย่างน้อย 1 field (title หรือ completed)",
  });

export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type ReplaceTodoInput = z.infer<typeof replaceTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
