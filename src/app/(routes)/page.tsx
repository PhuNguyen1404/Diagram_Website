export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <header className="text-center space-y-3">
          <p className="text-sm font-semibold text-blue-600">PlantUML Pro</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
            Nền tảng quản lý Workspaces & Diagram hiệu quả
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Tạo, lưu và chỉnh sửa sơ đồ PlantUML nhanh chóng. Dễ dàng tổ chức
            theo workspace, hỗ trợ nhiều loại sơ đồ và sẵn sàng tích hợp backend
            trong tương lai.
          </p>
        </header>

        <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Quản lý theo Workspace
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Nhóm các sơ đồ theo dự án, phân loại rõ ràng để dễ tìm kiếm và
              cộng tác.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Trình chỉnh sửa trực quan
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Editor PlantUML + preview tức thì, hỗ trợ zoom, tải xuống và sao
              chép link.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Sẵn sàng mở rộng
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Kiến trúc frontend tách lớp, thuận tiện tích hợp backend, auth và
              realtime trong tương lai.
            </p>
          </div>
        </section>

        <section className="mt-12 bg-blue-600 text-white rounded-2xl p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-semibold">Bắt đầu ngay hôm nay</h3>
            <p className="text-sm text-blue-100">
              Tạo workspace đầu tiên và xây dựng sơ đồ của bạn trong vài phút.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="/workspaces"
              className="inline-flex items-center justify-center rounded-md bg-white text-blue-700 px-4 py-2 text-sm font-medium hover:bg-blue-50 transition"
            >
              Đi tới Workspaces
            </a>
            <a
              href="/login"
              className="inline-flex items-center justify-center rounded-md border border-white/70 px-4 py-2 text-sm font-medium hover:bg-white/10 transition"
            >
              Đăng nhập
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
