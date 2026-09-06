# Tech Stack — Portfolio & Blog Cá Nhân

Tài liệu tóm tắt kiến trúc hiện tại. Quy tắc làm việc và lệnh kiểm tra nằm trong [AGENTS.md](AGENTS.md); phiên bản chính xác nằm trong manifest của từng ứng dụng.

## Kiến trúc

```text
Next.js frontend → HTTP/REST → ASP.NET Core API → EF Core/Npgsql → PostgreSQL
```

Frontend phụ trách giao diện và hiển thị nội dung; backend quản lý nghiệp vụ, xác thực và dữ liệu. Supabase đóng vai trò lưu trữ PostgreSQL, không thay thế API hoặc cơ chế auth của backend.

## Công nghệ đang dùng

| Thành phần | Công nghệ | Vị trí |
| --- | --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, App Router | `frontend/` |
| Ngôn ngữ giao diện | next-intl 4, VI mặc định và EN | `frontend/i18n/`, `frontend/messages/` |
| Giao diện và chuyển động | CSS custom properties, GSAP 3, @gsap/react | `frontend/app/globals.css`, `frontend/components/` |
| Công cụ frontend | pnpm, ESLint 9, TypeScript; Agentation hỗ trợ phát triển | `frontend/package.json` |
| Backend | ASP.NET Core 9 Web API, JWT authentication | `backend/PortfolioBlog.Api/` |
| Dữ liệu | EF Core 9, Npgsql 9, PostgreSQL | `Data/`, `Models/`, `Migrations/` trong backend |

Nguồn phiên bản: [frontend/package.json](frontend/package.json) và [PortfolioBlog.Api.csproj](backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj). Thiết kế tham khảo [DESIGN.md](DESIGN.md); token đang sử dụng nằm trong CSS của frontend.

## Các hợp đồng chính

- **API:** client chung là `frontend/lib/api.ts`. `NEXT_PUBLIC_API_URL` là origin (mặc định `http://localhost:5000`); endpoint bao gồm `/api/...`.
- **Auth:** một admin; login đặt JWT trong cookie HttpOnly. Browser gửi credentials và header `X-CSRF-Token` cho thao tác ghi. GET nội dung public; `/api/auth/me` và logout cần auth; login public và được miễn CSRF.
- **Dữ liệu:** posts, tags, projects, project steps, skills, experience, certifications và admin; schema do EF Core migrations quản lý.
- **Rendering:** cấu hình theo từng route; danh sách blog hiện dùng `force-dynamic`. Không coi toàn bộ ứng dụng là SSG/ISR.
- **i18n:** route có tiền tố `/vi` hoặc `/en`; nhãn giao diện có hai bản dịch. Không suy ra toàn bộ nội dung database đã hỗ trợ song ngữ.
- **Hiện trạng UI:** có trang chủ, danh sách/chi tiết blog và danh sách projects. Admin UI và chi tiết project chưa được triển khai; nội dung demo/fallback không chứng minh API hoạt động.

## Triển khai và cấu hình

Định hướng hạ tầng: Vercel cho frontend, Railway hoặc Render cho API, Supabase cho PostgreSQL. Đây là định hướng, không phải xác nhận các dịch vụ đã được triển khai.

- Local: frontend `http://localhost:3000`, API `http://localhost:5000`.
- Production: cấu hình API origin, CORS `AllowedOrigins` và credentials theo domain thực tế.
- Connection string và JWT secret dùng cấu hình môi trường; không commit giá trị thật. Tham khảo các file cấu hình mẫu đã được làm sạch.
- Giá dịch vụ, hạn mức, domain và trạng thái triển khai cần kiểm tra khi thực hiện deploy; không cố định trong tài liệu này.

Chi tiết kiến trúc: [project.md](.agents/rules/project.md). Tiêu chí kiểm tra: [quality.md](.agents/rules/quality.md). Theo dõi công việc: [task_tracking_protocol.md](.agents/rules/task_tracking_protocol.md).
