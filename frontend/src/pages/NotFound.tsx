import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FCF8F3]">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-[#166534]">404</h1>
        <p className="text-gray-500">Trang không tồn tại</p>
        <Link
          to="/login"
          className="text-[#D97706] font-semibold hover:underline"
        >
          Quay về đăng nhập
        </Link>
      </div>
    </div>
  );
}
