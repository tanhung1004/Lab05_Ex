# Lab 05 — Evidence Dashboard

Khung monorepo cho Lab 05: React frontend và Express backend nằm trong cùng repo, còn từng phần được triển khai trong module riêng. Chỉ tích hợp các phần mà đề yêu cầu; xem [task breakdown](docs/task-breakdown.md) để biết ranh giới giữa các exercise.

## Yêu cầu

- Node.js 20+
- npm 10+

## Chạy dự án

```bash
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend health check: http://localhost:3000/api/health

Tạo file `server/.env` từ `server/.env.example` khi cần cấu hình backend. Không commit secrets.

## Cấu trúc

```text
client/     React + Vite UI
server/     Express API
docs/       Yêu cầu và checklist theo exercise/sprint
```

Khi bắt đầu từng bài, đặt code theo feature: `client/src/features/<feature>/` cho UI/hooks và `server/src/modules/<feature>/` cho API/model. Ví dụ: `reels`, `messages`, `agentic`. Không đưa logic của nhiều exercise vào `App.jsx` hoặc một route file lớn.

## Quy trình làm bài

Hoàn thành và review từng exercise riêng, sau đó tạo một commit nhỏ cho exercise đó. Theo ảnh đề, Sprint 1 ghép Exercise 0.1 với 0.2; Sprint 2 nối reels frontend (1.1) với API endorse (1.2). Exercise 2.1/2.2 cùng thuộc luồng realtime; Exercise 3.1/3.2 tập trung vào WebMCP và governance. Các nhóm dùng chung repo nhưng giữ module riêng.
