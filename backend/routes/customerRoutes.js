import { Router } from "express";
import { createCustomer, deleteCustomer, getCustomers, updateCustomer } from "../controllers/customerController.js";
import { authorize, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/", getCustomers);
router.post("/", createCustomer);
router.put("/:id", updateCustomer);
router.delete("/:id", authorize("Admin", "Sales Manager"), deleteCustomer);
export default router;
