// =========================================================
// [LAB 5 - BƯỚC 4 + BTVN] CONTROLLER XỬ LÝ CRUD SẢN PHẨM
// Mỗi hàm nhận (req, res) để xử lý một API tương ứng
// =========================================================
import { products, generateId } from "../data/products.js";

// 1. GET /api/products?keyword=thun&category=Thời trang
// Lấy danh sách sản phẩm, hỗ trợ tìm kiếm theo từ khóa và lọc theo danh mục
export function getAll(req, res) {
  const { keyword = "", category } = req.query;
  const kw = String(keyword).toLowerCase();
  const result = products.filter(
    (p) => p.name.toLowerCase().includes(kw) && (!category || p.category === category)
  );
  res.json(result);
}

// 2. GET /api/products/:id
// Lấy thông tin chi tiết 1 sản phẩm theo id; không có trả về 404
export function getById(req, res) {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  res.json(product);
}

// 3. POST /api/products
// Thêm sản phẩm mới; kiểm tra dữ liệu đầu vào hợp lệ rồi trả về 201 Created
export function create(req, res) {
  const { name, price, category, stock = 0 } = req.body;
  if (!name || typeof price !== "number" || price < 0 || !category) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }
  const product = { id: generateId(), name, price, category, stock };
  products.push(product);
  res.status(201).json(product); // 201 Created
}

// 4. PUT /api/products/:id
// Cập nhật thông tin sản phẩm theo id; [BTVN 3] kiểm tra dữ liệu hợp lệ giống create
export function update(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  // Gộp dữ liệu cũ với dữ liệu mới (luôn giữ nguyên id gốc), sau đó kiểm tra hợp lệ
  const updated = { ...products[index], ...req.body, id: products[index].id };
  if (
    !updated.name ||
    typeof updated.price !== "number" ||
    updated.price < 0 ||
    !updated.category ||
    typeof updated.stock !== "number" ||
    updated.stock < 0
  ) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price/stock không hợp lệ" });
  }

  products[index] = updated;
  res.json(products[index]);
}

// 5. [BTVN Lab 5 - Bài 1] PATCH /api/products/:id/stock
// Chỉ cập nhật số lượng tồn kho { "stock": số }, trả 400 nếu không phải số hoặc bị âm
export function updateStock(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  const { stock } = req.body;
  if (typeof stock !== "number" || stock < 0) {
    return res.status(400).json({ message: "Giá trị stock không hợp lệ (phải là số >= 0)" });
  }

  products[index] = { ...products[index], stock };
  res.json(products[index]);
}

// 6. DELETE /api/products/:id
// Xóa sản phẩm theo id; thành công trả về 204 No Content (không có body)
export function remove(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  products.splice(index, 1);
  res.status(204).end(); // 204 No Content
}

// 7. [BTVN Lab 5 - Bài 2] GET /api/categories
// Trả về mảng tên danh mục không trùng lặp dùng Set
export function getCategories(req, res) {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json(categories);
}
