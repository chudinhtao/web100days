import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import {
  FiHome,
  FiLogOut,
  FiMenu,
  FiX
} from 'react-icons/fi';

const AdminDashboard = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0f0f0f] text-gray-300">

      {/* OVERLAY MOBILE */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed z-40 lg:static
        w-64 h-screen bg-[#181818] border-r border-gray-800 flex flex-col
        transform transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0`}
      >

        {/* LOGO */}
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">
              100Day
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Football & Billiards
            </p>
          </div>

          {/* CLOSE BUTTON MOBILE */}
          <button
            onClick={() => setOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 py-6 space-y-2">

          <NavLink
            to="/admin"
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-xl transition
              ${isActive
                ? 'bg-green-500/10 text-green-400 border border-green-500/30'
                : 'hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <FiHome />
            Dashboard
          </NavLink>

        </nav>

        {/* FOOTER */}
        <div className="p-4 border-t border-gray-800">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition"
          >
            <FiLogOut />
            Logout
          </NavLink>
        </div>

      </aside>

      {/* MAIN AREA */}
      <main className="flex-1 flex flex-col overflow-hidden">

        {/* HEADER */}
        <header className="h-16 flex items-center justify-between px-4 lg:px-8 border-b border-gray-800 bg-[#0f0f0f]">

          {/* HAMBURGER MOBILE */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <FiMenu size={22} />
          </button>

          <h2 className="text-lg font-semibold text-white hidden lg:block">
            Admin Panel
          </h2>

          <div className="flex items-center gap-3 cursor-pointer group">
            <img
              src="https://res-console.cloudinary.com/dbasln8ox/thumbnails/v1/image/upload/v1771005928/c3BvcnRfZ2RmNXY1/drilldown"
              alt="Avatar"
              className="w-9 h-9 rounded-full border border-gray-700 group-hover:border-green-500 transition"
            />
            <span className="text-sm text-gray-400 group-hover:text-white transition hidden sm:block">
              Admin
            </span>
          </div>

        </header>

        {/* CONTENT */}
        {/* Đã thêm 3 class ẩn scrollbar ở dòng bên dưới */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 bg-[#121212] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <Outlet />
        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;