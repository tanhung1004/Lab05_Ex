export default function App() {
  return (
    <main className="welcome">
      <p className="eyebrow">UIT · S3T · LAB 05</p>
      <h1>Evidence Dashboard</h1>
      <p className="intro">
        Khung dự án đã sẵn sàng. Các màn hình và chức năng sẽ được thêm theo
        từng exercise trong checklist.
      </p>
      <a href="/api/health" target="_blank" rel="noreferrer">
        Kiểm tra kết nối API <span aria-hidden="true">↗</span>
      </a>
    </main>
  );
}
