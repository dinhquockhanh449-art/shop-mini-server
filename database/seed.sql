-- =========================================================
-- [LAB 5 - BƯỚC 1] DỮ LIỆU MẪU SHOPMINI (4 danh mục, 12 sản phẩm)
-- =========================================================
USE shopmini;

-- Thêm 4 danh mục chuẩn (id tự tăng 1..4)
INSERT INTO categories (name) VALUES
  ('Thời trang'),
  ('Điện tử'),
  ('Gia dụng'),
  ('Phụ kiện');

-- Thêm đủ 12 sản phẩm mẫu phân bổ đều cho 4 danh mục
INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Áo thun basic',          150000, 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80', 'Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.',   12, 1),
  ('Quần jean slim',         420000, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&auto=format&fit=crop&q=80', 'Quần jean co giãn nhẹ, ống đứng ôm vừa.',                     5, 1),
  ('Tai nghe Bluetooth',     690000, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80', 'Tai nghe không dây, pin 20 giờ, Bluetooth 5.3.',              0, 2),
  ('Bình giữ nhiệt 500ml',   185000, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=80', 'Bình inox 2 lớp, giữ nóng 12 giờ, giữ lạnh 24 giờ.',         20, 3),
  ('Balo laptop 15 inch',    550000, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=80', 'Balo chống sốc cho laptop đến 15,6 inch, nhiều ngăn.',        8, 4),
  ('Chuột không dây',        245000, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&auto=format&fit=crop&q=80', 'Chuột không dây 2.4 GHz, pin AA dùng khoảng 12 tháng.',      15, 2),
  ('Áo khoác gió thể thao',  390000, 'https://placehold.co/400x300?text=Ao+khoac',   'Áo khoác gió 2 lớp nhẹ, chống nắng và cản gió tốt.',          14, 1),
  ('Bàn phím cơ mini',       850000, 'https://placehold.co/400x300?text=Ban+phim',   'Bàn phím cơ layout 68 phím, đèn LED trắng, switch êm.',        7, 2),
  ('Đèn bàn học LED',        260000, 'https://placehold.co/400x300?text=Den+ban',    'Đèn LED chống cận 3 chế độ sáng, tiết kiệm điện.',            18, 3),
  ('Ấm siêu tốc 1.8L',       310000, 'https://placehold.co/400x300?text=Am+sieu+toc','Ấm đun nước inox 304 tự ngắt an toàn khi sôi.',               11, 3),
  ('Mũ lưỡi trai unisex',     99000, 'https://placehold.co/400x300?text=Mu+luoi+trai','Mũ vải kaki thoáng khí, khóa chỉnh kích cỡ linh hoạt.',      25, 4),
  ('Ví da nam',              280000, 'https://placehold.co/400x300?text=Vi+da',      'Ví da bò thật, nhiều ngăn đựng thẻ.',                          9, 4);
