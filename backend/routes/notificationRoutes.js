import { Router } from "express";
import { getNotifications, markAllRead, markRead } from "../controllers/notificationController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/", getNotifications);
router.put("/:id/read", markRead);
router.put("/read-all", markAllRead);
export default router;
