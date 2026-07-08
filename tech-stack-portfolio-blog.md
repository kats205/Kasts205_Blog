# Tech Stack — Portfolio & Blog Cá Nhân

## Tổng quan kiến trúc

```
[Next.js Frontend] ---HTTP/REST---> [ASP.NET Core Web API] ---EF Core---> [PostgreSQL (Supabase)]
     (Vercel)                           (Railway/Render)
```

## 1. Frontend — Next.js (React)

- **Router:** App Router (Next.js 13+)
- **Rendering:** SSG/ISR cho trang blog để tối ưu SEO và tốc độ tải
  - Danh sách bài viết + trang chi tiết dùng `generateStaticParams` kết hợp `revalidate` (ISR) thay vì fetch mỗi lần
- **Lý do chọn:** SEO tốt (quan trọng với blog cần Google index), performance cao, dễ deploy trên Vercel

## 2. Backend — ASP.NET Core Web API

**Packages cần thiết:**
```
Npgsql.EntityFrameworkCore.PostgreSQL
Microsoft.EntityFrameworkCore.Design
```

**Cấu trúc project gợi ý:**
```
/Controllers
  - PostsController.cs      // CRUD bài viết
  - AuthController.cs        // login admin
  - TagsController.cs
/Models
  - Post.cs
  - Tag.cs
/Data
  - AppDbContext.cs
```

**Ghi chú về auth:**
- Vì chỉ 1 admin quản trị nội dung → không cần hệ thống user phức tạp
- Chỉ cần 1 tài khoản admin + JWT đơn giản để bảo vệ các API `POST`/`PUT`/`DELETE`
- API `GET` (đọc bài viết) để public, không cần auth

## 3. Database — PostgreSQL (Supabase)

- Lấy connection string PostgreSQL từ Supabase project settings
- Dùng trong `appsettings.json` / biến môi trường (`.env`) của ASP.NET Core — **không commit vào Git**
- Vẫn dùng EF Core Migrations như bình thường; Supabase chỉ đóng vai trò host Postgres
- Free tier Supabase: ~500MB, đủ dùng cho blog cá nhân

## 4. Deploy & Domain

| Phần | Nơi deploy | Ghi chú |
|---|---|---|
| Next.js | Vercel | Free tier, CI/CD tự động từ GitHub |
| ASP.NET Core API | Railway hoặc Render | Free tier có thể "ngủ" sau thời gian không dùng |
| Database | Supabase | Free tier ~500MB |
| Domain `.vn` | Trỏ DNS về Vercel (frontend) | API thường dùng subdomain riêng, vd `api.tenmien.vn` |

**Lưu ý về domain `.vn`:**
- Phải đăng ký qua nhà đăng ký được VNNIC ủy quyền (Mắt Bão, PA Vietnam, Nhân Hòa...)
- Không đăng ký được qua Namecheap/GoDaddy như domain quốc tế
- Giá tham khảo: ~350k–750k/năm tùy loại (`.vn`, `.com.vn`...)

## 5. GitHub Repository

- **Visibility:** Public — để showcase code cho nhà tuyển dụng/đồng nghiệp
- **License gợi ý:** MIT License (đơn giản, phổ biến, cho phép người khác dùng lại code)
- **Trước khi public, cần đảm bảo:**
  - Không commit `.env`, connection string, API key
  - Thêm `.gitignore` từ đầu dự án
  - Nếu lỡ commit secrets trước đó, cần xóa khỏi git history (không chỉ xóa file)

## 6. Checklist triển khai (gợi ý thứ tự)

- [ ] Thiết kế schema `Post` / `Tag` trong PostgreSQL
- [ ] Setup project ASP.NET Core Web API, kết nối Supabase qua Npgsql
- [ ] Viết migrations + seed data mẫu
- [ ] Xây dựng API CRUD cho `Post`, `Tag`
- [ ] Setup JWT auth cho admin
- [ ] Khởi tạo Next.js project, cấu hình App Router + ISR
- [ ] Kết nối Next.js gọi API backend
- [ ] Deploy backend lên Railway/Render
- [ ] Deploy frontend lên Vercel
- [ ] Mua domain `.vn`, trỏ DNS về Vercel
- [ ] Cấu hình subdomain API (vd `api.tenmien.vn`)
