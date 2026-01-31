import { useState } from "react";
import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import { registerApi } from "../../api/user.api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Register() {
   const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
     const [userName, setUserName] = useState("");

  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await registerApi({userName, email, password });
      toast.success("Đăng ký thành công 🎉");
      navigate("/login");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Đăng ký thất bại");
    }
  };

  return (
    <AuthLayout
      title="Đăng ký"
      subtitle="Tạo tài khoản mới trong vài giây"
    >
      <form onSubmit={submit} className="space-y-5">
		 <Input
          type="text"
          placeholder="username"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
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
            bg-gradient-to-r from-[#D97706] to-[#f59e0b]
            hover:opacity-90 transition
            shadow-lg
          "
        >
          Đăng ký
        </button>

        <p className="text-sm text-center text-gray-500">
          Đã có tài khoản?{" "}
          <span className="text-[#166534] cursor-pointer hover:underline">
            Đăng nhập
          </span>
        </p>
      </form>
    </AuthLayout>
  );
}
