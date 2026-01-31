import { useState } from "react";
import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../../api/user.api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await loginApi({ email, password });

      toast.success("Đăng nhập thành công 🎉");

      // backend trả { user: { email, role } }
	  console.log(res)
      localStorage.setItem("user", JSON.stringify(res.data.data));

      // điều hướng theo role
      if (res.data.data.role === "admin") {
        navigate("/admin");
      } 
	else if (res.data.data.role === "user") {
        navigate("/user");
      }else {
        navigate("/login");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Đăng nhập thất bại");
    }
  };

  return (
    <AuthLayout
      title="Đăng nhập"
      subtitle="Chào mừng bạn quay lại 👋"
    >
      <form onSubmit={submit} className="space-y-5">
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="
            w-full rounded-xl py-3 font-semibold text-white
            bg-gradient-to-r from-[#166534] to-[#1f7a4a]
            hover:opacity-90 transition
            shadow-lg
          "
        >
          Đăng nhập
        </button>

        <p className="text-sm text-center text-gray-500">
          Chưa có tài khoản?{" "}
          <span className="text-[#D97706] cursor-pointer hover:underline">
            Đăng ký
          </span>
        </p>
      </form>
    </AuthLayout>
  );
}
