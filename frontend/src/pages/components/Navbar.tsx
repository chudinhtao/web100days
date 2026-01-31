import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center px-6 py-4 bg-white shadow">
      <h1 className="font-bold text-[#166534]">
        {user.role === "admin" ? "Admin Panel" : "User Dashboard"}
      </h1>

      <button
        onClick={logout}
        className="text-sm text-white px-4 py-2 rounded bg-[#D97706]"
      >
        Đăng xuất
      </button>
    </div>
  );
}
