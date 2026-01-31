import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AdminDashboard() {


  return (
    <div className="min-h-screen bg-[#FCF8F3]">
      <Navbar />
      {/* CONTENT */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
