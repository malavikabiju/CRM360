import { Router } from "express";
import { createTask, deleteTask, getTasks, updateTask } from "../controllers/taskController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", authorize("Admin", "Sales Manager"), deleteTask);
export default router;
