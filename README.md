# 📚 Bookstore Project

<div align="center">

**Ứng dụng nhà sách trực tuyến đầy đủ gồm cửa hàng khách hàng, giỏ hàng, thanh toán và trang quản trị.**

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![React](https://img.shields.io/badge/React-18-149ECA?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?logo=tailwindcss)

[Tính năng](#-tính-năng) •
[Cài đặt](#-cài-đặt) •
[Cấu trúc](#-cấu-trúc-dự-án) •
[API](#-tổng-quan-api) •
[Khắc phục](#-khắc-phục-sự-cố)

</div>

---

## ✨ Giới thiệu

**Bookstore** là website bán sách full-stack, được xây dựng theo mô hình REST API. Khách hàng có thể khám phá sách, tìm kiếm theo từ khóa và thể loại, quản lý giỏ hàng, đặt đơn và theo dõi trạng thái. Quản trị viên có thể quản lý sách, người dùng, đơn hàng cùng doanh thu qua dashboard trực quan.

## 🧭 Tính năng

### 🛍️ Cửa hàng

- Trang chủ với sách bán chạy theo từng thể loại.
- Danh sách sách mới và danh mục sách.
- Tìm kiếm, lọc và xem chi tiết đầu sách.
- Giỏ hàng được lưu cục bộ bằng Zustand.
- Quy trình thanh toán và tạo đơn hàng.
- Lịch sử đơn hàng, xem chi tiết và hủy đơn.
- Quản lý thông tin tài khoản.

### 🔐 Tài khoản

- Đăng ký tài khoản.
- Xác thực email bằng mã OTP.
- Gửi lại mã xác thực.
- Đăng nhập bằng JWT.
- Quên mật khẩu và đặt lại mật khẩu bằng OTP.
- Cập nhật hồ sơ và đổi mật khẩu.

### 🛠️ Quản trị

- Dashboard thống kê tổng đầu sách, đơn hàng, doanh thu và người dùng.
- Biểu đồ doanh thu theo 7, 30 hoặc 90 ngày.
- Thêm, cập nhật và ẩn/xóa sách.
- Quản lý đơn hàng và thay đổi trạng thái.
- Hủy đơn hàng kèm lý do.
- Xem, thêm, sửa, khóa/mở khóa hoặc xóa người dùng.

### 📦 Trạng thái đơn hàng

| Trạng thái | Ý nghĩa |
|---|---|
| `PENDING` | Chờ xử lý |
| `PROCESSING` | Đang xử lý |
| `SHIPPED` | Đang giao |
| `DELIVERED` | Đã giao |
| `CANCELLED` | Đã hủy |

## 🧰 Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Frontend | Next.js 14, React 18, TypeScript, Tailwind CSS |
| State management | Zustand |
| HTTP client | Axios |
| Backend | Node.js, Express 5 |
| Cơ sở dữ liệu | MySQL |
| ORM | Prisma 6 |
| Xác thực | JSON Web Token, bcrypt |
| Gửi email OTP | Nodemailer |
| Icons | Lucide React |

## 🏗️ Kiến trúc

```text
Trình duyệt
    ↓
Next.js Frontend (:3000)
    ↓ REST/JSON
Express Backend (:5000)
    ↓ Prisma ORM
MySQL Database
```

## 📁 Cấu trúc dự án

```text
bookstore-project/
├── bookstore-backend/
│   ├── prisma/
│   │   ├── migrations/       # Lịch sử migration
│   │   ├── schema.prisma     # Các model dữ liệu
│   │   ├── seed.ts           # Dữ liệu mẫu
│   │   └── seedAdmin.ts      # Tạo tài khoản quản trị
│   ├── src/
│   │   ├── controllers/      # Xử lý request/response
│   │   ├── middlewares/      # JWT, phân quyền, lỗi
│   │   ├── routes/           # REST routes
│   │   ├── services/         # Business logic
│   │   ├── utils/            # JWT, bcrypt, email
│   │   └── app.js            # Cấu hình Express
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── bookstore-frontend/
│   ├── src/
│   │   ├── app/              # Trang storefront và admin
│   │   ├── components/       # UI components
│   │   ├── lib/              # Axios và utilities
│   │   ├── store/            # Auth/cart state
│   │   └── types/            # Kiểu dữ liệu TypeScript
│   ├── .env.local
│   └── package.json
└── README.md
```

## 🚀 Cài đặt

### Yêu cầu

- Node.js 18 trở lên
- npm đi kèm Node.js
- MySQL 8 hoặc MySQL tương thích
- SMTP hoặc tài khoản email để gửi OTP trong môi trường production

### 1. Clone dự án

```powershell
git clone https://github.com/quangluc301/bookstore-project.git
cd bookstore-project
```

### 2. Tạo cơ sở dữ liệu MySQL

Kết nối MySQL và chạy:

```sql
CREATE DATABASE bookstore CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Bạn cũng có thể đặt tên database khác, miễn là cập nhật `DATABASE_URL` tương ứng.

### 3. Cấu hình backend

```powershell
cd bookstore-backend
npm install
Copy-Item .env.example .env
```

Cập nhật `bookstore-backend/.env`:

```dotenv
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/bookstore"
JWT_SECRET="dat-mot-chuoi-bi-mat-dai-va-ngau-nhien"
SEED_ADMIN_PASSWORD="MatKhauAdmin123!"
SEED_SAMPLE_USER_PASSWORD="Reader123!"

# Không bắt buộc trong development
SMTP_HOST="smtp.example.com"
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER="your-smtp-username"
SMTP_PASSWORD="your-smtp-password"
SMTP_FROM="Bookstore <no-reply@example.com>"
```

> ⚠️ Dùng mật khẩu mạnh, khác biệt cho mỗi môi trường. Không commit file `.env`.

`JWT_SECRET` bắt buộc. Khi chưa cấu hình SMTP, backend ở development sẽ in mã OTP ra console; ở production email bắt buộc được cấu hình.

### 4. Tạo schema và nạp dữ liệu

Trong thư mục `bookstore-backend`:

```powershell
npx prisma migrate deploy
npx prisma generate
npm run db:seed
npm run db:seed-admin
```

Hoặc khi đang phát triển và muốn Prisma tự tạo migration mới:

```powershell
npx prisma migrate dev
npx prisma generate
```

Khi nạp dữ liệu seed, dự án sẽ tạo hoặc cập nhật khoảng 20 đầu sách, một người dùng mẫu và một đơn hàng mẫu.

Tài khoản seed có sẵn:

| Vai trò | Email | Mật khẩu |
|---|---|---|
| Người dùng | `nguyenvana@gmail.com` | Giá trị `SEED_SAMPLE_USER_PASSWORD`; mặc định `Reader123!` |
| Quản trị | `luuquangluc301@gmail.com` | Giá trị `SEED_ADMIN_PASSWORD` |

Tài khoản admin chỉ seed trong môi trường không phải `production`.

### 5. Cấu hình frontend

Mở terminal mới:

```powershell
cd bookstore-frontend
npm install
```

Nội dung `bookstore-frontend/.env.local`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## ▶️ Chạy ứng dụng

### Backend

```powershell
cd bookstore-backend
npm run dev
```

Backend chạy tại:

- API: `http://localhost:5000/api`
- Health check: `http://localhost:5000/api/health`

Chạy production cục bộ:

```powershell
npm start
```

### Frontend

Mở terminal mới:

```powershell
cd bookstore-frontend
npm run dev
```

Frontend chạy tại:

- Storefront: `http://localhost:3000`
- Admin: `http://localhost:3000/admin`

## 🔑 Các lệnh thường dùng

### Backend

| Lệnh | Mô tả |
|---|---|
| `npm run dev` | Chạy backend với nodemon |
| `npm start` | Chạy backend bằng Node.js |
| `npm run db:seed` | Nạp dữ liệu sách, user và đơn hàng mẫu |
| `npm run db:seed-admin` | Tạo/cập nhật tài khoản admin |
| `npx prisma migrate dev` | Tạo và áp dụng migration trong development |
| `npx prisma migrate deploy` | Áp dụng migration trong môi trường triển khai |
| `npx prisma generate` | Sinh Prisma Client |
| `npx prisma studio` | Mở giao diện quản lý dữ liệu |

### Frontend

| Lệnh | Mô tả |
|---|---|
| `npm run dev` | Chạy Next.js development |
| `npm run build` | Build ứng dụng production |
| `npm start` | Chạy production build |
| `npm run lint` | Kiểm tra ESLint |

## 🔌 Tổng quan API

Backend mặc định sử dụng tiền tố `/api`.

### Authentication

| Method | Endpoint | Quyền | Mô tả |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Đăng ký tài khoản |
| `POST` | `/api/auth/verify-email` | Public | Xác thực email bằng OTP |
| `POST` | `/api/auth/resend-verification` | Public | Gửi lại OTP |
| `POST` | `/api/auth/forgot-password` | Public | Gửi OTP đặt lại mật khẩu |
| `POST` | `/api/auth/reset-password` | Public | Đặt lại mật khẩu |
| `POST` | `/api/auth/login` | Public | Đăng nhập |
| `GET` | `/api/auth/me` | User | Xem hồ sơ |
| `PATCH` | `/api/auth/me` | User | Cập nhật hồ sơ |
| `PATCH` | `/api/auth/me/password` | User | Đổi mật khẩu |

### Sách

| Method | Endpoint | Quyền | Mô tả |
|---|---|---|---|
| `GET` | `/api/books` | Public | Danh sách và tìm kiếm sách |
| `GET` | `/api/books/new-arrivals` | Public | Sách mới |
| `GET` | `/api/books/best-sellers` | Public | Sách bán chạy |
| `GET` | `/api/books/:id` | Public | Chi tiết sách |
| `GET` | `/api/books/admin/all` | Admin | Tất cả sách cho quản trị |
| `POST` | `/api/books` | Admin | Thêm sách |
| `PUT` | `/api/books/:id` | Admin | Cập nhật sách |
| `DELETE` | `/api/books/:id` | Admin | Xóa sách |

### Đơn hàng

| Method | Endpoint | Quyền | Mô tả |
|---|---|---|---|
| `POST` | `/api/orders` | User | Tạo đơn hàng |
| `GET` | `/api/orders` | User | Xem đơn của tài khoản |
| `PATCH` | `/api/orders/:id/cancel` | User | Hủy đơn |
| `GET` | `/api/orders/admin/stats` | Admin | Thống kê dashboard |
| `GET` | `/api/orders/admin/all` | Admin | Danh sách mọi đơn |
| `POST` | `/api/orders/admin` | Admin | Tạo đơn thay mặt khách |
| `PATCH` | `/api/orders/:id/status` | Admin | Cập nhật trạng thái |
| `PATCH` | `/api/orders/admin/:id/cancel` | Admin | Hủy đơn kèm lý do |

### Người dùng

| Method | Endpoint | Quyền | Mô tả |
|---|---|---|---|
| `GET` | `/api/users` | Admin | Danh sách người dùng |
| `POST` | `/api/users` | Admin | Thêm người dùng |
| `PATCH` | `/api/users/:id` | Admin | Cập nhật người dùng |
| `PATCH` | `/api/users/:id/status` | Admin | Khóa/mở khóa |
| `DELETE` | `/api/users/:id` | Admin | Xóa người dùng |

Các API cần đăng nhập nhận JWT qua header:

```http
Authorization: Bearer <token>
```

## 🗄️ Mô hình dữ liệu

- `User`: tài khoản, vai trò, trạng thái, hồ sơ và mã OTP.
- `Book`: thông tin đầu sách, giá, tồn kho và trạng thái hoạt động.
- `BookImage`: tối đa 4 ảnh/sách trong dữ liệu seed.
- `Order`: thông tin người nhận, tổng tiền, trạng thái và lý do hủy.
- `OrderItem`: sản phẩm snapshot trong đơn hàng, gồm tên và đơn giá.

## 🔧 Khắc phục sự cố

### Backend không khởi động

- Kiểm tra MySQL đang chạy.
- Kiểm tra `DATABASE_URL` trong `bookstore-backend/.env`.
- Đảm bảo `JWT_SECRET` đã có giá trị.
- Chạy lại `npx prisma generate`.

### Prisma không kết nối MySQL

```powershell
mysql -u USER -p
CREATE DATABASE bookstore CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Sau đó cập nhật đúng tên người dùng, mật khẩu và cổng trong `DATABASE_URL`.

### Không nhận được mã OTP

- Trong development, kiểm tra mã in trong terminal backend.
- Trong production, kiểm tra đầy đủ `SMTP_HOST`, `SMTP_PORT`, `SMTP_FROM`, `SMTP_USER` và `SMTP_PASSWORD`.
- Kiểm tra nhà cung cấp SMTP cho phép tài khoản gửi thư.

### Frontend không gọi được API

- Xác nhận backend đang chạy tại cổng `5000`.
- Kiểm tra `NEXT_PUBLIC_API_URL` trong `bookstore-frontend/.env.local`.
- Khởi động lại frontend sau khi thay đổi file môi trường.

### Build frontend lỗi

```powershell
cd bookstore-frontend
npm run lint
npm run build
```

## 🔒 Ghi chú bảo mật

- Không commit `.env` hoặc khóa bí mật.
- Dùng JWT secret ngẫu nhiên, có độ dài mạnh.
- Cấu hình password và SMTP riêng cho từng môi trường.
- Giới hạn và kiểm tra dữ liệu đầu vào trước khi triển khai production.
- Xác thực quyền `ADMIN` ở backend, không chỉ phụ thuộc giao diện.

## 🤝 Đóng góp

1. Fork repository.
2. Tạo nhánh tính năng: `git checkout -b feature/ten-tinh-nang`
3. Commit thay đổi: `git commit -m "Thêm tính năng ..."`
4. Push nhánh: `git push origin feature/ten-tinh-nang`
5. Tạo Pull Request.

---

<div align="center">

Được xây dựng cho mục đích học tập, phát triển và demo ứng dụng thương mại điện tử.

</div>
