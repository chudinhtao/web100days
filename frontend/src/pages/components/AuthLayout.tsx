import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export default function AuthLayout({ title, subtitle, children }: Props) {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-[#FCF8F3]">
      
      {/* LEFT - IMAGE / BRAND */}
      <div className="hidden md:flex relative items-center justify-center
        bg-gradient-to-br from-[#166534] via-[#1f7a4a] to-[#D97706]">
        
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative text-white px-10 text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-wide">
            Activity Manager
          </h1>
          <p className="text-lg opacity-90">
            Quản lý đá bóng, bắn bia, hoạt động cá nhân
          </p>
        </div>
      </div>

      {/* RIGHT - FORM */}
      <div className="flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-[#166534] mb-2">
            {title}
          </h2>

          {subtitle && (
            <p className="text-gray-500 mb-6">{subtitle}</p>
          )}

          {children}
        </div>
      </div>
    </div>
  );
}
