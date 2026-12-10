// =========================================================
// [LAB 6 - BƯỚC 3] ROUTE DANH MỤC (src/routes/category.routes.js)
// =========================================================
import { Router } from "express";
import * as categoryController from "../controllers/category.controller.js";

const router = Router();

router.get("/", categoryController.getAll);

export default router;
