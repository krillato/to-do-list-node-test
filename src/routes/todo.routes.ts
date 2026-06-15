import { Router } from "express";
import { todoController } from "../controllers/todo.controller";

/** map HTTP verb + path → controller (ไม่มี logic) */
const router = Router();

router.get("/", todoController.list);
router.get("/:id", todoController.getById);
router.post("/", todoController.create);
router.put("/:id", todoController.replace);
router.patch("/:id", todoController.update);
router.delete("/:id", todoController.remove);

export default router;
