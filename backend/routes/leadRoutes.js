import { Router } from "express";
import { convertLead, createLead, deleteLead, getLeads, updateLead } from "../controllers/leadController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/", getLeads);
router.post("/", createLead);
router.put("/:id", updateLead);
router.post("/:id/convert", convertLead);
router.delete("/:id", authorize("Admin", "Sales Manager"), deleteLead);
export default router;
