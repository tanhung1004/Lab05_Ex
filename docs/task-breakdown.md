# Lab 05 — Task breakdown

Làm theo thứ tự bên dưới. Mỗi exercise là một đơn vị làm việc và commit riêng sau khi cùng review. Dùng chung repo không có nghĩa là mọi exercise phụ thuộc nhau: chỉ ghép ở các điểm đề ghi rõ. Giữ UI/hooks ở feature riêng trong `client`, API/model ở module riêng trong `server`.

## Exercise 0.1 — Pure useReducer & Split Context

- [x] Kiểm tra repo khung: không có source FormContext/Lab 4; thiết kế Provider theo yêu cầu slide.
- [x] Định nghĩa state ban đầu (`theme`, `activeTab`) và action rõ ràng.
- [x] Viết `appReducer(state, action)` thuần: không sửa state cũ, không side effect; xử lý action không hợp lệ an toàn.
- [x] Tạo `AppStateContext` và `AppDispatchContext`; Provider dùng `useReducer` và lồng hai provider.
- [x] Tách custom hooks đọc state và dispatch; xử lý trường hợp hook dùng ngoài Provider.
- [x] Chuyển các consumer sang đúng context; `ThemeToggle` chỉ dùng dispatch context.
- [x] Dùng `className`, đồng bộ `dataset.theme` theo state trong effect của Provider, không đặt side effect trong reducer.
- **Commit gợi ý:** `feat(exercise-0.1): add pure reducer and split contexts`

## Exercise 0.2 — Zero-Effect Pagination & Container Queries

- [x] Xác định props `clips`, `page`, `pageSize` của `EvidenceGrid` và props `clip` của `EvidenceCard`.
- [x] Khởi tạo state danh sách từ mảng clip demo; dữ liệu thật sẽ được nối ở task API.
- [x] Tính `totalPages`, chỉ số đầu và `visibleItems` trực tiếp trong render; không lưu mảng đã cắt bằng `useEffect`.
- [x] Thêm điều hướng trang, giới hạn trang hiển thị hợp lệ và empty state.
- [x] Dùng `_id` làm React key cho card.
- [x] Dùng `100dvh` cùng CSS container queries/units, không đặt chiều rộng cứng cho grid.
- [x] Đảm bảo nút phân trang cao 44px và bố cục co về một cột trên màn hình hẹp.
- **Commit gợi ý:** `feat(exercise-0.2): derive pagination and make grid responsive`

## Sprint 1 — Evidence Dashboard Shell

- [x] Ghép Provider từ Exercise 0.1 với grid từ Exercise 0.2 trong một UI shell.
- [x] Tạo điều hướng tab; trang Evidence truyền danh sách clips vào grid.
- [x] Cài dependency, chạy Vite và API; `npm run build` thành công, Vite trả HTTP 200 và `/api/health` trả trạng thái `ok`.
- [x] Rà soát Chrome ở viewport khoảng 800px và 512px CSS: Evidence co từ ba cột về một cột, không thấy tràn ngang; Messages hiện empty/config states.
- [x] Kiểm tra pagination trang 1→2, error alert khi API trả 503, và empty state + `Trang 1 / 1` bằng SSR render.
- [ ] Dùng React DevTools Profiler: xác nhận đổi trang không render lại `ThemeToggle`; lưu lại cách kiểm chứng/kết quả.
- [x] Có tối thiểu hai commit nguyên tử cho các thay đổi Sprint 1 theo đề (Exercise 0.1 và 0.2).
- **Commit gợi ý:** `feat(sprint-1): integrate evidence dashboard shell`

## Exercise 1.1 — 60fps Vertical Reels & IntersectionObserver

- [x] Định nghĩa contract demo cho `ReelCard`: `_id`, `player`, `caption`, `videoUrl`.
- [x] Dựng viewport reels cao `100dvh`, `overflow-y: auto`, `scroll-snap-type: y mandatory`; video dùng `object-fit: cover`.
- [x] Mỗi card quan sát visibility bằng `IntersectionObserver` với threshold 0.75.
- [x] Phát video khi đủ visible, bắt lỗi `play()`; pause khi rời viewport.
- [x] Disconnect observer và pause video khi unmount.
- [x] Dùng CSS keyframes cho marquee; thêm nút âm thanh semantic, accessible và điều khiển được bằng bàn phím.
- [x] Build frontend thành công với `npm run build`.
- [x] Kiểm tra trên Chrome: cuộn chuyển theo scroll-snap sang reel kế tiếp.
- [x] Thay URL MP4 bên ngoài bằng video demo cục bộ; Chrome phát được và các frame thay đổi giữa hai ảnh chụp.
- [x] Cuộn qua reel tiếp theo: scroll-snap chuyển clip 01→02; Chrome Media Internals ghi nhận các player không active là `kSuspended`/`kPause`.
- [ ] Thay clip pattern tổng hợp bằng handcam footage được cung cấp/cho phép sử dụng.
- **Commit gợi ý:** `feat(exercise-1.1): add observer-driven vertical reels`

## Exercise 1.2 — Express 5, Mongoose 8 & Atomic `$inc`

- [x] Rà soát server skeleton: chưa có callback Mongoose hoặc cờ kết nối cũ; dùng async/await và kết nối Mongoose mới.
- [x] Dùng Mongoose 8.24.12; chuyển `endorsements` sang Number, `default: 0`, `min: 0`.
- [x] Tạo `PATCH /api/v2/reels/:id/endorse` dùng `findByIdAndUpdate` với `$inc`, `new: true`, `runValidators: true`.
- [x] Trả 404 khi không tìm thấy reel; chuyển lỗi bất đồng bộ qua middleware Express 5.
- [x] Smoke check: id sai trả 400; DB chưa cấu hình trả 503; `npm audit fix` báo 0 vulnerabilities.
- [x] Với MongoDB local, kiểm tra cập nhật thành công, reel không tồn tại trả 404 và 20 endorse đồng thời không làm mất lượt (temporary test DB đã được xóa sau kiểm tra).
- **Commit gợi ý:** `feat(exercise-1.2): add atomic reel endorsement endpoint`

## Sprint 2 — Handcam Reels & Atomic Petition Counter

- [x] Kết nối nút endorse trong `ReelCard` với endpoint PATCH.
- [x] Đồng bộ số lượt trả về và xử lý trạng thái đang gửi/lỗi.
- [x] Build frontend thành công sau khi nối API.
- [x] Cuộn qua reels trên Chrome; Media Internals xác nhận player không active đã pause/suspend.
- [x] Gửi 20 thao tác endorse đồng thời; các response có count 1–20 và tổng persisted bằng 20.
- **Commit gợi ý:** `feat(sprint-2): connect reels to atomic endorsement API`

## Exercise 2.1 — WebSocket Cleanup & Firebase Modular SDK

- [x] Dùng `VITE_PUSHER_KEY` và `VITE_PUSHER_CLUSTER`; ghi biến cần thiết trong `client/.env.example`, không đưa credential thật vào repo.
- [x] Tạo `useRealtimeRoom(roomId, onMessage)`; kết nối chỉ phụ thuộc `[roomId]`, callback mới được chuyển qua ref.
- [x] Khi cleanup: unbind đúng handler, unsubscribe channel, disconnect client.
- [x] Chuyển Firebase Auth sang modular SDK: `initializeApp`, `getAuth`, `signInWithPopup`.
- [x] Thêm room UI, hiển thị tình trạng cấu hình; nút đăng nhập được khóa khi chưa có Firebase env.
- [x] Build frontend thành công; `npm install` báo 0 vulnerabilities sau khi pin dependency đã vá.
- [ ] Với Pusher env thật, xác nhận nhận message và cleanup khi đổi room/unmount.
- [ ] Với Firebase project env thật, kiểm tra popup sign-in.
- **Commit gợi ý:** `fix(exercise-2.1): clean realtime subscriptions and modernize auth`

## Exercise 2.2 — MongoDB Change Streams & Token-Verified API

- [x] Chuẩn hóa message schema: `roomId`, `senderUid`, `senderName`, `role`, nội dung và `timestamps: true`.
- [x] Mở Change Stream chỉ cho insert; phát full document và `_id` ổn định cho client.
- [x] Đăng ký listener/error handling và đóng stream khi server tắt.
- [x] Đọc runtime keys từ `process.env`; cấu hình Firebase Admin phía server.
- [x] Middleware xác thực Firebase ID token trước các route được bảo vệ.
- [x] Chỉ nhận nội dung từ body; lấy danh tính/role từ token đã xác minh và không trả chi tiết credential trong lỗi.
- [ ] Với MongoDB replica set, Firebase và Pusher đã cấu hình, kiểm tra tạo message, lịch sử, Change Stream và token sai/hết hạn.
- [ ] Chốt chính sách phân quyền thành viên theo room (bài chưa cung cấp nguồn dữ liệu/claim thành viên); hiện API yêu cầu token hợp lệ và giới hạn truy vấn theo roomId.
- **Commit gợi ý:** `feat(exercise-2.2): stream messages and verify API tokens`

## Exercise 3.1 — React Tools qua `modelContext`

- [x] Feature-detect `document.modelContext` trước, fallback `navigator.modelContext`; không giả định API có mặt ở mọi browser.
- [x] Đăng ký tool chỉ đọc `searchEvidenceClips`, mô tả input `player` và schema tham số.
- [x] Dùng chung `queryEvidenceClips` với UI; tìm theo player, xác thực input và giới hạn kết quả tối đa 10 clip.
- [x] Unregister tool khi component/hook unmount, kể cả khi đăng ký bất đồng bộ vừa hoàn tất.
- [x] Hiển thị trạng thái fallback để trang evidence vẫn dùng được khi WebMCP thiếu hoặc lỗi.
- [x] Kiểm tra Chrome không có WebMCP: trạng thái fallback hiện rõ và tab Evidence vẫn sử dụng được.
- [ ] Thử đăng ký/unregister trên browser có triển khai `document.modelContext` hoặc `navigator.modelContext`.
- **Commit gợi ý:** `feat(exercise-3.1): expose read-only evidence search tool`

## Exercise 3.2 — Human-in-the-Loop, `llms.txt` & React Upgrade

- [x] Tool gửi hỗ trợ yêu cầu `requestUserInteraction` nếu browser có; nếu thiếu, mở confirm/cancel trong UI và chỉ gọi API sau khi xác nhận.
- [x] Tạo `client/public/llms.txt` mô tả API/schema, giới hạn tốc độ và chính sách bảo mật khớp routes hiện tại.
- [x] Dùng CSS Module và lucide-react cho hộp xác nhận; rà soát thấy styled-components/phosphor-react không có trong repo; nâng React/React DOM lên 19.3.1.
- [x] Validate nội dung phía server, thêm giới hạn 30 endorse/phút/IP và 10 message/phút/IP; ghi rõ secret chỉ ở server.
- [x] Smoke test API: các lần ghi vượt ngưỡng trả 429; `client/public/llms.txt` có trong build output.
- [ ] Trên browser hỗ trợ WebMCP/Firebase, kiểm tra confirm/cancel không gửi request khi hủy, gửi thành công sau xác nhận và tool cleanup khi rời trang.
- [ ] Kiểm tra render dialog responsive/accessibility trên browser.
- [x] SSR kiểm tra dialog có `role="alertdialog"`, `aria-modal`, label/description; CSS có breakpoint 420px.
- [x] Kiểm tra trạng thái browser hiện tại: Pusher chưa cấu hình, WebMCP thiếu và nút Firebase login bị khóa đúng khi thiếu env.
- **Commit gợi ý:** `feat(exercise-3.2): add consent flow and agent guidance`

## Ranh giới tích hợp theo đề

- **Ghép bắt buộc:** Exercise 0.1 + 0.2 tại Sprint 1; Exercise 1.1 + 1.2 tại Sprint 2.
- **Cùng một luồng chức năng:** Exercise 2.1 (client realtime) và 2.2 (server streaming/auth).
- **Nhóm agentic riêng:** Exercise 3.1/3.2 thêm khả năng khám phá công cụ, xác nhận thao tác và tài liệu cho agent. Ảnh đề không yêu cầu ghép chúng vào Sprint 1/2.
- Mỗi nhóm vẫn nằm trong cùng repo để dùng chung app/server khi cần; không cần tạo repo con cho từng exercise.

## Còn chờ môi trường/kiểm thử

- MongoDB local hiện là standalone: atomic endorsement đã được kiểm tra trên database tạm, còn Change Streams cần replica set.
- Firebase/Pusher live flow cần cấu hình các biến trong `client/.env.example` và `server/.env.example`; các mẫu hiện để trống.
- Còn cần React DevTools Profiler, browser hỗ trợ WebMCP để xác nhận register/unregister và consent confirm/cancel, cùng Firebase/Pusher + MongoDB replica set cho realtime end-to-end.
- `client/public/videos/demo-reel.mp4` là clip pattern tổng hợp cục bộ 60fps để kiểm tra autoplay/scroll; thay bằng handcam footage được phép dùng trước khi nộp nếu đề yêu cầu clip thật.
- Chưa có membership store cho rooms: API chấp nhận Firebase user hợp lệ với room ID đúng định dạng; chính sách private-room cần được chốt trước khi dùng dữ liệu riêng tư.

## Quy ước commit

- Một commit cho một exercise hoặc một mốc tích hợp được đề yêu cầu.
- Trước commit: xem `git diff`, chạy các bước kiểm tra liên quan đã thống nhất và ghi rõ kết quả.
- Dùng tiền tố `feat`, `fix`, `docs` theo loại thay đổi; không đưa `.env` hoặc credential thật vào Git.
