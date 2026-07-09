# Hướng Dẫn Khởi Chạy Nhanh Dự Án Kasts205 Blog (Quick Run Guide)

Tài liệu này hướng dẫn cách thiết lập môi trường, cấu hình biến môi trường và khởi chạy song song **Backend (ASP.NET Core 9 Web API)** và **Frontend (Next.js 16 App Router)** cho dự án Kasts205 Blog.

---

## 1. Yêu cầu môi trường (Prerequisites)

Trước khi bắt đầu, hãy đảm bảo hệ thống đã cài đặt:
- **.NET SDK 9.0+**: Kiểm tra bằng lệnh `dotnet --version`
- **Node.js 20.x+**: Kiểm tra bằng lệnh `node -v`
- **pnpm 9.x+**: Cài đặt qua `npm i -g pnpm`, kiểm tra bằng `pnpm -v`
- **PostgreSQL / Supabase**: Chuẩn bị sẵn Connection String PostgreSQL từ Supabase (hoặc PostgreSQL local).

---

## 2. Cấu hình biến môi trường (Environment Setup)

### A. Backend (`backend/PortfolioBlog.Api/`)
Tạo hoặc chỉnh sửa file `appsettings.Development.json` trong thư mục `backend/PortfolioBlog.Api/` (file này đã được loại trừ trong `.gitignore` để bảo mật):

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=your-supabase-db.supabase.co;Port=5432;Database=postgres;Username=postgres;Password=YOUR_PASSWORD;SSL Mode=Require;Trust Server Certificate=true"
  },
  "Jwt": {
    "SecretKey": "YOUR_LONG_RANDOM_SECRET_KEY_FOR_JWT_SIGNING_MIN_32_CHARS",
    "Issuer": "PortfolioBlogApi",
    "Audience": "PortfolioBlogClient"
  },
  "Admin": {
    "Username": "admin",
    "Password": "ChangeMeImmediately!2026"
  },
  "AllowedOrigins": "http://localhost:3000"
}
```

> [!IMPORTANT]
> - Tài khoản Admin trong block `"Admin"` sẽ tự động được băm bằng PBKDF2 và khởi tạo vào database trong lần chạy đầu tiên nếu bảng `Admins` trống.
> - **Tuyệt đối không** commit các secret thực tế lên Git.

---

### B. Frontend (`frontend/`)
Tạo file `.env.local` trong thư mục `frontend/`:

```env
# Địa chỉ Backend API lúc phát triển local
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## 3. Khởi chạy Backend (ASP.NET Core 9)

Mở terminal tại thư mục gốc dự án (`d:\coding for Future\Own Project\Kasts205_Blog`):

### Bước 1: Build & Cập nhật Database (EF Core Migrations)
```bash
# Build backend
dotnet build backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj

# Áp dụng migration để tạo bảng trên PostgreSQL/Supabase
cd backend/PortfolioBlog.Api
dotnet ef database update
cd ../..
```

### Bước 2: Chạy API Dev Server
```bash
# Nếu đang đứng ở thư mục gốc (Kasts205_Blog):
dotnet run --project backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj

# Hoặc nếu đang đứng sẵn trong thư mục backend/PortfolioBlog.Api:
# dotnet run
```

API sẽ khởi chạy tại:
- **HTTP**: `http://localhost:5000`
- **HTTPS**: `https://localhost:5001`
- **Health Check Endpoint**: `http://localhost:5000/api/health`

---

## 4. Khởi chạy Frontend (Next.js 16 App Router)

Mở một terminal thứ hai và di chuyển vào thư mục `frontend`:

### Bước 1: Cài đặt gói phụ thuộc
```bash
cd frontend
pnpm install
```

### Bước 2: Chạy Next.js Dev Server
```bash
pnpm dev
```

Frontend sẽ khởi chạy tại:
- **Trang chủ**: `http://localhost:3000`
- Khi truy cập trang chủ, thẻ trạng thái **API Health Check** sẽ tự động hiển thị `API Live Connected` nếu Backend đang chạy ở `localhost:5000`.

---

## 5. Lệnh kiểm chứng Build (Trước khi Merge/Commit)

Để kiểm chứng toàn bộ ứng dụng không có lỗi biên dịch hay lỗi lint:

```bash
# 1. Kiểm chứng Backend
dotnet build backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj

# 2. Kiểm chứng Frontend
cd frontend && pnpm build
```

---

## 6. Tổng hợp API Endpoints chính

| Endpoint | Method | Phân quyền | Mô tả |
| :--- | :---: | :---: | :--- |
| `/api/health` | `GET` | Public | Kiểm tra trạng thái API |
| `/api/auth/login` | `POST` | Public (Rate Limited 5 req/min) | Đăng nhập Admin, trả về HttpOnly Cookie `token` + Cookie `csrf_token` |
| `/api/auth/logout` | `POST` | `[Authorize]` + CSRF | Đăng xuất Admin |
| `/api/auth/me` | `GET` | `[Authorize]` | Lấy thông tin admin hiện tại |
| `/api/posts` | `GET` | Public | Danh sách bài viết blog |
| `/api/posts` | `POST` | `[Authorize]` + CSRF | Tạo bài viết mới |
| `/api/projects` | `GET` | Public | Danh sách dự án |
| `/api/projects` | `POST` | `[Authorize]` + CSRF | Tạo dự án mới |
| `/api/skills` | `GET` / `POST` | `GET`: Public / `POST`: `[Authorize]` | Quản lý kỹ năng |
| `/api/experience` | `GET` / `POST` | `GET`: Public / `POST`: `[Authorize]` | Quản lý kinh nghiệm |
| `/api/certifications` | `GET` / `POST` | `GET`: Public / `POST`: `[Authorize]` | Quản lý chứng chỉ |
| `/api/tags` | `GET` / `POST` | `GET`: Public / `POST`: `[Authorize]` | Quản lý Tags |
