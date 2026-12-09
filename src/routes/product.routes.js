// =========================================================
// [LAB 5 - BƯỚC 4 + BTVN] ĐỊNH TUYẾN API SẢN PHẨM (src/routes/product.routes.js)
// Tiền tố "/api/products" đã được gắn trong app.js nên ở đây chỉ viết phần đuôi
// =========================================================
import { Router } from "express";
import * as productController from "../controllers/product.controller.js";

const router = Router();

router.get("/", productController.getAll);                // GET    /api/products
router.get("/:id", productController.getById);            // GET    /api/products/:id
router.post("/", productController.create);               // POST   /api/products
router.put("/:id", productController.update);             // PUT    /api/products/:id
router.patch("/:id/stock", productController.updateStock); // [BTVN 1] PATCH /api/products/:id/stock
router.delete("/:id", productController.remove);          // DELETE /api/products/:id

export default router;
