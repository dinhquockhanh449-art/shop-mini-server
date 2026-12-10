// =========================================================
// [LAB 6 - BƯỚC 3] CONTROLLER DANH MỤC (src/controllers/category.controller.js)
// =========================================================
import * as Category from "../models/category.model.js";

// GET /api/categories
export async function getAll(req, res) {
  res.json(await Category.findAll());
}
