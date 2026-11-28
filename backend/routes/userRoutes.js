import { Router } from "express";
import { getUsers, updateUser } from "../controllers/userController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/", authorize("Admin", "Sales Manager"), getUsers);
router.put("/:id", authorize("Admin"), updateUser);
export default router;
