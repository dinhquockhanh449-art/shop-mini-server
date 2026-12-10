// =========================================================
// [LAB 6 - BƯỚC 3] ROUTE SẢN PHẨM CÓ MIDDLEWARE VALIDATE
// (src/routes/product.routes.js)
// =========================================================
import { Router } from "express";
import * as productController from "../controllers/product.controller.js";
import { validate } from "../middlewares/validate.js";
import {
  idParamSchema,
  productQuerySchema,
  productSchema,
} from "../validators/product.schema.js";

const router = Router();

// Mỗi route gắn middleware validate trước controller để lọc dữ liệu đầu vào
router.get("/", validate(productQuerySchema, "query"), productController.getAll);
router.get("/:id", validate(idParamSchema, "params"), productController.getById);
router.post("/", validate(productSchema), productController.create);
router.put(
  "/:id",
  validate(idParamSchema, "params"),
  validate(productSchema),
  productController.update
);
router.delete("/:id", validate(idParamSchema, "params"), productController.remove);

export default router;
