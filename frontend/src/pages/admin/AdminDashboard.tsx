import { Outlet } from "react-router-dom";
import ActivityCard from "../components/ActivityCard";
import Navbar from "../components/Navbar";

export default function AdminDashboard() {
  const activities = [
    {
      title: "Bắn bia cuối tuần",
      description: "CLB thể thao Quận 1",
      time: "2026-02-03 19:00",
    },
  ];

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
