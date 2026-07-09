# Implementation Plan: Kasts205 Portfolio + Blog

## Tổng quan

Xây dựng trang web tích hợp portfolio + blog cá nhân theo phong cách tham khảo từ
[cuongincloud.me](https://cuongincloud.me/), nhưng áp dụng design system từ `DESIGN.md`
(Apple-inspired: SF Pro / Inter, surface alternation, Action Blue #0066cc, GSAP animation,
glasmorphism dark mode). Mục tiêu: tìm việc Backend/Cloud/DevOps + chia sẻ bài viết kỹ thuật.

**Tech Stack đã xác định:**
- Frontend: Next.js (App Router) + TypeScript — đã có scaffold tại `/frontend`
- Backend: ASP.NET Core 8 Web API — đã build thành công
- Database: PostgreSQL / Supabase — models + migrations đã apply
- Language: Tiếng Việt mặc định, toggle VI/EN
- i18n: `next-intl` (đã được user approve tường minh)
- Animation: GSAP (ScrollTrigger, SplitText)
- Style: Vanilla CSS theo DESIGN.md tokens — **dark-mode-first**

---

## ✅ Quyết định đã xác nhận

| Hạng mục | Quyết định |
|---|---|
| Dark mode | **Dark-first**: nền `#000000`, surface tiles sáng là "highlight" |
| i18n library | **next-intl** hoặc **i18next** (user approve — xem lưu ý bên dưới) |
| Accent color (dark bg) | **Giữ `#0066cc`** — không shift sang #2997ff |
| Bilingual scope | **Cả UI labels lẫn content** (bio, skills, project descriptions) |
| Admin routes | Xem bảng Admin Routes bên dưới |

### Admin Routes

| Route | Chức năng |
|---|---|
| `/admin` | Dashboard chính (stats, quick access) |
| `/admin/posts` | Danh sách bài viết (table + search + filter) |
| `/admin/posts/new` | Tạo bài viết mới |
| `/admin/posts/[id]` | Edit bài viết |
| `/admin/projects` | Danh sách projects |
| `/admin/projects/new` | Tạo project mới |
| `/admin/projects/[id]` | Edit project |
| `/admin/skills` | Quản lý skills |
| `/admin/experience` | Quản lý experience |
| `/admin/certifications` | Quản lý certifications |
| `/admin/login` | Đăng nhập (public) |

> [!NOTE]
> **i18n library choice:** User cho phép dùng `next-intl` hoặc `i18next`. Đề xuất **`next-intl`** vì tích hợp tốt hơn với Next.js App Router (server components, `generateStaticParams`, middleware locale detection). Sẽ confirm trước khi install.

---

## 🛠️ Áp dụng Agent Skills theo Phase (Đã được User xác nhận)

Dưới đây là ánh xạ cụ thể các **Skill chuyên biệt** sẽ được gọi (`view_file` trên `SKILL.md`) trước và trong quá trình thực hiện từng phase để đảm bảo chất lượng code cao nhất:

| Phase | Các Skill Áp Dụng | Trọng tâm |
|---|---|---|
| **Phase 4 (Backend JWT, CSRF, Controllers)** | `security-and-hardening`<br>`api-and-interface-design` | Bảo mật httpOnly cookie, double-submit CSRF, PBKDF2 hash, rate limit, REST API & DTO clean contract. |
| **Phase 5 (Design System & Global Layout)** | `design-taste-frontend`<br>`high-end-visual-design` | Apple-inspired dark-mode tokens, font typography chuẩn, glassmorphism blur navbar, layout vô cực anti-slop. |
| **Phase 8 (Shared Utils: api.ts, i18n, gsap)** | `api-and-interface-design`<br>`gsap-react` | Fetch wrapper tự động kèm `credentials: 'include'`, cấu hình bilingual `next-intl`, register GSAP plugins chuẩn React. |
| **Phase 6 (Public Portfolio & Blog Pages)** | `design-taste-frontend`<br>`high-end-visual-design`<br>`gsap-react` & `gsap-scrolltrigger` | Trang chủ WOW visual, scroll-driven animations 60fps, stagger reveal chữ/cards, SSR/SSG Markdown render. |
| **Phase 7 (Admin Dashboard & Markdown Editor)** | `frontend-ui-engineering`<br>`security-and-hardening` | Quản trị CRUD mượt mà, phân quyền route qua middleware, gửi kèm `X-CSRF-Token` khi tạo/sửa/xóa bài viết & project. |

---

## Security Architecture

### 1. JWT Auth Flow
```
Admin → POST /api/auth/login { username, password }
              ↓
        AuthController verifies password hash (PBKDF2 via IPasswordHasher)
              ↓
        Response: Set-Cookie: token=eyJ... (HttpOnly; SameSite + Secure tùy env)
              ↓ (cookie gắn vào browser tự động)
        Mọi request sau: browser tự gửi cookie theo
              ↓
        API đọc cookie và validate JWT server-side
              ↓
        Hết hạn / không hợp lệ: trả 401 → frontend redirect /admin/login
```

> [!IMPORTANT]
> **httpOnly cookie**: JavaScript phía client **không đọc được token**. Đó chính xác là mục đích — chống XSS đánh cắp. Expiry được xử lý qua 401 response từ API, không parse client-side.

### 2. Phân quyền theo HTTP method

| Method | Yêu cầu auth | Ví dụ |
|---|---|---|
| `GET` | ❌ Public | Đọc bài viết, tags, projects |
| `POST` | ✅ `[Authorize]` | Tạo bài viết mới |
| `PUT` | ✅ `[Authorize]` | Sửa bài viết |
| `DELETE` | ✅ `[Authorize]` | Xóa bài viết |

> [!CAUTION]
> Controller phải dùng `[Authorize]` attribute ở **action level** (không phải controller level) để các GET action vẫn public được. Hoặc dùng `[AllowAnonymous]` override trên GET nếu bảo vệ toàn bộ controller.

### 3. Secret Management
- JWT secret key và connection string PostgreSQL **chỉ lưu trong biến môi trường**
- Files cần có trong `.gitignore` ngay từ commit đầu: `appsettings.Development.json`, `.env`, `.env.local`
- Dùng `appsettings.Development.example.json` (đã có) làm template, không có giá trị thật
- Repo là **public trên GitHub** — secret leak trong Git history là không thể khôi phục

### 4. CORS
- Dev: whitelist `http://localhost:3000`
- Production: whitelist Vercel URL (cụ thể, ví dụ `https://kasts205.vercel.app`)
- **Bắt buộc** gọi `AllowCredentials()` kèm origin cụ thể — thiếu dòng này cookie sẽ không bao giờ được gửi cross-origin
- **Không thể** kết hợp `AllowAnyOrigin()` với `AllowCredentials()` — ASP.NET sẽ throw exception
- Config trong `Program.cs` — tách policy `LocalDev` và `Production`

### 5. CSRF Protection
- `SameSite=None` bắt buộc do frontend/backend khác domain → cookie tự động gửi kể cả từ trang độc hại → CORS whitelist không chống được CSRF
- **Giải pháp: Double-Submit Cookie pattern**
  - Login response: set thêm 1 cookie readable `csrf_token=<random>` (không httpOnly)
  - Mọi request ghi (POST/PUT/DELETE): frontend đọc `csrf_token` cookie, gửi kèm header `X-CSRF-Token`
  - Backend middleware kiểm tra header `X-CSRF-Token` khớp với cookie `csrf_token`
  - Trang độc hại không đọc được cookie `csrf_token` (same-origin policy) nên không giả được header

### 6. Cookie Config: Dev vs Production

| Attribute | Dev (localhost) | Production (Vercel ↔ Railway) |
|---|---|---|
| `HttpOnly` | `true` | `true` |
| `Secure` | `false` | `true` |
| `SameSite` | `Lax` | `None` |
| `Domain` | không set | không set |

> [!CAUTION]
> `SameSite=None` chỉ hoạt động khi `Secure=true` (HTTPS). Nếu set `SameSite=None; Secure=false` — browser sẽ tự động reject cookie. Dev local dùng HTTP nên phải dùng `SameSite=Lax`.

### 7. Frontend Route Protection
- `middleware.ts` — next-intl middleware bắt `/admin/*`, kiểm tra sự tồn tại của httpOnly cookie
- Nếu không có cookie → redirect `/[locale]/admin/login`
- Token **không được parse phía client** (httpOnly — JS không đọc được)
- Expiry handling: API trả `401` → `api.ts` tự động redirect `/admin/login`
- Logout: gọi `POST /api/auth/logout` → backend clear cookie qua `Set-Cookie: token=; Max-Age=0`

---

## Proposed Changes

---

### Phase 4 — Backend: JWT Auth + Controllers

> [!NOTE]
> Backend là prerequisite cho Admin Dashboard. Public pages có thể làm song song với static/mock data.

#### [MODIFY] [Program.cs](file:///d:/coding%20for%20Future/Own%20Project/Kasts205_Blog/backend/PortfolioBlog.Api/Program.cs)
- Thêm `Microsoft.AspNetCore.Authentication.JwtBearer` package + configuration
- Register `IPasswordHasher<Admin>` service (PBKDF2 — default của ASP.NET Core Identity)
- JWT options: `ValidateIssuer`, `ValidateAudience`, `ValidateLifetime`, `ValidateIssuerSigningKey` = true
- CORS: tách 2 policies — `LocalDev` và `Production`; cả 2 đều phải gọi `AllowCredentials()` kèm origin cụ thể
- **Không** dùng `AllowAnyOrigin()` — incompatible với `AllowCredentials()`
- Secrets đọc từ env vars: `Jwt__Secret`, `Jwt__Issuer`, `Jwt__Audience`
- Register rate limiting middleware cho `/api/auth/login`
- Register CSRF middleware (double-submit cookie pattern)

#### [NEW] `backend/PortfolioBlog.Api/Controllers/AuthController.cs`
- `POST /api/auth/login` — nhận `{username, password}`, verify PBKDF2 hash với Admin record
- Khi thành công:
  - Set `token` cookie: `HttpOnly=true`, `SameSite=Lax/None` + `Secure` theo env
  - Set `csrf_token` cookie: `HttpOnly=false` (JS cần đọc), `SameSite=Lax/None` + `Secure=false/true` theo env — cùng logic Dev/Production với `token` cookie
- Trả JSON `{ message: "ok", expiresAt }` (không expose token trong body)
- `POST /api/auth/logout` — clear cả `token` và `csrf_token` cookie (`Max-Age=0`)
- Không expose password hash trong response
- **Rate limit**: tối đa 5 lần/phút/IP — trả `429 Too Many Requests` khi vượt ngưỡng

#### [NEW] `backend/PortfolioBlog.Api/Middleware/LoginRateLimitMiddleware.cs`
- Middleware đơn giản: in-memory `Dictionary<string, (int count, DateTime window)>` theo IP
- Reset counter mỗi 60 giây; block khi count > 5
- Chỉ áp dụng cho `POST /api/auth/login`

#### [NEW] `backend/PortfolioBlog.Api/Middleware/CsrfMiddleware.cs`
- Kiểm tra header `X-CSRF-Token` khớp với cookie `csrf_token` cho mọi request ghi (POST/PUT/DELETE)
- Bỏ qua `POST /api/auth/login` (chưa có cookie lúc đăng nhập)
- Trả `403 Forbidden` nếu header thiếu hoặc không khớp

#### [NEW] `backend/PortfolioBlog.Api/Scripts/SeedAdmin.cs` — Seed admin account
- Model `Admin` đã có trong [Admin.cs](file:///d:/coding%20for%20Future/Own%20Project/Kasts205_Blog/backend/PortfolioBlog.Api/Models/Admin.cs): `Id`, `Username`, `PasswordHash`, `CreatedAt`
- Migration đã tạo bảng `admins` trong DB
- Cần seed 1 lần: đọc `Admin__Username` và `Admin__Password` từ env vars, hash bằng PBKDF2 (qua `IPasswordHasher`), insert vào DB
- Chạy khi `admins` table rỗng (idempotent — không tạo duplicate)
- Gọi trong `Program.cs` trước `app.Run()` — nếu môi trường dev thì seed tự động, production thì chạy thủ công 1 lần

#### [NEW] `backend/PortfolioBlog.Api/Controllers/PostsController.cs`
| Method | Route | Auth |
|---|---|---|
| GET | `/api/posts` | Public |
| GET | `/api/posts/{slug}` | Public |
| POST | `/api/posts` | `[Authorize]` |
| PUT | `/api/posts/{id}` | `[Authorize]` |
| DELETE | `/api/posts/{id}` | `[Authorize]` |

#### [NEW] `backend/PortfolioBlog.Api/Controllers/ProjectsController.cs`
- Tương tự PostsController, thêm `GET /api/projects/{slug}/steps`

#### [NEW] `backend/PortfolioBlog.Api/Controllers/SkillsController.cs`
#### [NEW] `backend/PortfolioBlog.Api/Controllers/ExperienceController.cs`
#### [NEW] `backend/PortfolioBlog.Api/Controllers/CertificationsController.cs`
#### [NEW] `backend/PortfolioBlog.Api/Controllers/TagsController.cs`
- `GET /api/tags` — public, trả list tags với post count

#### [NEW] `backend/PortfolioBlog.Api/DTOs/` — Request/Response DTOs
- Tách DTO khỏi Model để tránh expose internal fields

#### ℹ️ Quyết định: Ảnh / Featured Image
- **Chọn URL-only** — admin nhập URL từ dịch vụ ngoài (Cloudinary, Imgur, v.v.)
- Không có file upload trong phạm vi hiện tại
- Nếu cần upload thật trong tương lai: Supabase Storage là lựa chọn tự nhiên (cùng infrastructure với DB)

---

### Phase 5 — Frontend: Design System + Global Layout

#### [MODIFY] [globals.css](file:///d:/coding%20for%20Future/Own%20Project/Kasts205_Blog/frontend/app/globals.css)
Implement full CSS custom property system từ DESIGN.md:
```css
:root {
  --color-primary: #0066cc;
  --color-primary-on-dark: #2997ff;
  --color-ink: #1d1d1f;
  --color-canvas: #ffffff;
  --color-surface-black: #000000;
  --color-surface-tile-1: #272729;
  /* ... all tokens */
  --font-display: 'Inter', system-ui, -apple-system, sans-serif;
  --font-body: 'Inter', system-ui, -apple-system, sans-serif;
}
```

#### [MODIFY] [layout.tsx](file:///d:/coding%20for%20Future/Own%20Project/Kasts205_Blog/frontend/app/layout.tsx)
- Import Inter từ `next/font/google`
- Add `<GlobalNav />` component
- Add language context provider (VI/EN toggle)
- Dark mode `<html>` class

#### [NEW] `frontend/components/layout/GlobalNav.tsx`
- Glassmorphism sticky nav: `backdrop-filter: blur(20px)`
- Links: Trang chủ / Blog / Projects / About
- Right side: Language toggle (VI | EN) + GitHub icon
- Mobile: hamburger collapse

#### [NEW] `frontend/components/layout/Footer.tsx`

---

### Phase 6 — Frontend: Public Pages

#### [MODIFY] [page.tsx](file:///d:/coding%20for%20Future/Own%20Project/Kasts205_Blog/frontend/app/page.tsx) — Homepage
Sections (scroll-based, full-bleed tile alternation):

| Section | Surface | Content |
|---|---|---|
| Hero | `surface-black` | Tên + tagline + CTA "Xem projects" + "Đọc blog" |
| Quote | `surface-tile-1` | Câu trích dẫn cá nhân (như cuongincloud.me) |
| Core Skills | `canvas` (light) | Grid skills nhóm theo category |
| Certifications | `surface-tile-2` | Card certs với badge |
| Selected Works | `canvas-parchment` | 2-3 featured projects |
| Experience | `surface-black` | Timeline kinh nghiệm |
| Blog / Writing | `canvas` | Latest 3 bài posts |
| CTA Footer | `surface-tile-1` | "Let's connect" + social links |

GSAP Animations:
- `ScrollTrigger` fade-up cho mỗi section
- Tên trong Hero: `SplitText` stagger reveal
- Skills cards: stagger slide-in từ trái

#### [NEW] `frontend/app/blog/page.tsx`
- Grid bài viết, filter theo tag
- ISR: `revalidate = 3600`

#### [NEW] `frontend/app/blog/[slug]/page.tsx`
- Markdown render (dùng `remark` / `react-markdown`)
- Reading time, tags, "bài viết liên quan"
- GSAP: scroll progress bar
- `generateStaticParams` cho SSG

#### [NEW] `frontend/app/projects/page.tsx`
- Grid projects, filter theo tag

#### [NEW] `frontend/app/projects/[slug]/page.tsx`
- Hero image, mô tả, tech stack tags
- `ProjectStep` component (lộ trình triển khai từng bước)
- GSAP: pin hero khi scroll

---

### Phase 7 — Frontend: Admin Dashboard

#### [NEW] `frontend/app/admin/` — Protected route group
- `layout.tsx` — Server Component kiểm tra cookie tồn tại, redirect `/admin/login` nếu chưa auth
- `page.tsx` — Dashboard: stats cards (total posts, projects, skills), recent activity
- `login/page.tsx` — form đăng nhập, gọi `POST /api/auth/login`, server set httpOnly cookie

#### [NEW] `frontend/app/admin/posts/page.tsx`
- Table: Title / Status (Draft/Published) / CreatedAt / Actions (Edit, Delete)
- Search + filter by tag
- Pagination

#### [NEW] `frontend/app/admin/posts/new/page.tsx`
- Markdown editor split-view (editor trái, preview phải)
- Tag multi-select
- Publish/Draft toggle
- Auto-generate slug từ title

#### [NEW] `frontend/app/admin/posts/[id]/page.tsx`
- Edit form pre-filled từ API
- Cùng layout với `/posts/new`

#### [NEW] `frontend/app/admin/projects/page.tsx`
#### [NEW] `frontend/app/admin/projects/new/page.tsx`
- Form: title, slug, description, tech stack tags, featured image URL, project steps

#### [NEW] `frontend/app/admin/projects/[id]/page.tsx`
#### [NEW] `frontend/app/admin/skills/page.tsx`
#### [NEW] `frontend/app/admin/experience/page.tsx`
#### [NEW] `frontend/app/admin/certifications/page.tsx`

---

### Phase 8 — Shared Utilities

#### [NEW] `frontend/lib/api.ts`
- Typed fetch wrapper — `apiFetch<T>(url, options?)`
- `credentials: 'include'` — browser tự gửi httpOnly cookie theo mọi request
- Error handling: `401` → redirect `/admin/login` (token hết hạn hoặc không hợp lệ)
- **Không** inject `Authorization: Bearer` thủ công — cookie được gửi tự động

#### [NEW] `frontend/i18n/` — next-intl setup
- `messages/vi.json` — Tiếng Việt (mặc định)
- `messages/en.json` — Tiếng Anh
- `i18n.ts` — next-intl config (locales: `['vi', 'en']`, defaultLocale: `'vi'`)
- Scope: **cả UI labels lẫn content** (bio, skill names, project descriptions song ngữ)

#### [NEW] `frontend/lib/gsap.ts`
- GSAP registration file: import core + ScrollTrigger + SplitText
- Export `gsap` instance đã register plugins

#### [MODIFY] `frontend/middleware.ts`
- next-intl middleware: locale detection + redirect
- Bảo vệ `/admin/*` routes (check JWT cookie)

---

### Phase 9 — Deploy

#### Backend → Railway/Render
- Dockerfile hoặc `dotnet publish` config
- Env vars: `ConnectionStrings__DefaultConnection`, `Jwt__Secret`, `Jwt__Issuer`

#### Frontend → Vercel
- Env vars: `NEXT_PUBLIC_API_URL`
- Vercel project settings: root `/frontend`

---

## Verification Plan

### Automated Tests
```bash
# Backend build
dotnet build backend/PortfolioBlog.Api/PortfolioBlog.Api.csproj

# Frontend build
cd frontend && npm run build
```

### Manual Verification
- [ ] `GET /api/health` trả `{ status: "ok" }`
- [ ] `POST /api/auth/login` với đúng credentials → response có `Set-Cookie` header (không phải token trong body)
- [ ] `POST /api/auth/login` với đúng credentials → set đồng thời `token` (httpOnly) và `csrf_token` (readable)
- [ ] `POST /api/auth/login` với sai password → `401 Unauthorized`
- [ ] `POST /api/posts` không có cookie → `401 Unauthorized`
- [ ] `POST /api/posts` có cookie nhưng thiếu `X-CSRF-Token` header → `403 Forbidden`
- [ ] `POST /api/posts` có cookie + đúng `X-CSRF-Token` → `201 Created`
- [ ] `POST /api/posts` với cookie hết hạn → `401 Unauthorized`
- [ ] `GET /api/posts` không có cookie → `200 OK` (public)
- [ ] `POST /api/auth/login` 6 lần liên tiếp từ 1 IP → lần thứ 6 trả `429 Too Many Requests`
- [ ] CORS: request `credentials: 'include'` từ `localhost:3000` được chấp nhận
- [ ] CORS: request từ origin lạ → bị reject
- [ ] Homepage load, GSAP animations chạy, không console error
- [ ] Blog slug page: SSG render đúng markdown
- [ ] Truy cập `/admin` không có JWT cookie → redirect `/admin/login`
- [ ] Mobile responsive tại 375px, 768px, 1280px
- [ ] Kiểm tra `.gitignore`: `appsettings.Development.json`, `.env`, `.env.local` đều bị ignore

---

## Thứ tự ưu tiên thực thi

```
Phase 5 (Design System) ─────────────── song song với ─────────────── Phase 4 (Backend)
        ↓                                                                       ↓
Phase 8 (Shared Utils: api.ts, i18n, gsap) ◄───────────────────────────────────
        ↓
Phase 6 (Public Pages)
        ↓
Phase 7 (Admin Dashboard)
        ↓
Phase 9 (Deploy)
```

**Thứ tự thực tế:**
1. Phase 5 — CSS tokens + Global layout
2. Phase 4 — Backend JWT + Controllers + Seed admin
3. Phase 8 — `api.ts`, `next-intl` i18n, `gsap.ts`
4. Phase 6 — Public pages (Homepage, Blog, Projects)
5. Phase 7 — Admin dashboard
6. Phase 9 — Deploy
