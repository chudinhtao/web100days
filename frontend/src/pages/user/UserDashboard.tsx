import { useEffect, useState } from "react";
import ActivityFeedCard  from "../components/ActivityCard";
import Navbar from "../components/Navbar";
import type { Activity } from "../types/Activity";
import { getAllActivities } from "../../api/user.api";
import toast from "react-hot-toast";


export default function UserDashboard() {
   const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const data = await getAllActivities();
      setActivities(data);
    } catch (err: any) {
      toast.error("Không tải được danh sách hoạt động");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCF8F3]">
      <Navbar />

      <div className="min-h-screen bg-[#F0F9FF]">
      <div className="max-w-3xl mx-auto p-6 space-y-6">
        {loading && (
          <p className="text-center text-[#0C4A6E]">
            Đang tải dữ liệu...
          </p>
        )}

        {!loading && activities.length === 0 && (
          <p className="text-center text-[#0C4A6E]/70">
            Chưa có hoạt động nào
          </p>
        )}

        {activities.map((item,index) => (
          <ActivityFeedCard key={index} data={item} />
        ))}
      </div>
    </div>
    </div>
  );
}
