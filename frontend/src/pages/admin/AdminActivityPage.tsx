import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import type { Activity } from "../types/Activity";
import { createActivity, deleteActivity, getAllActivities, updateActivity } from "../../api/user.api";
import ActivityForm from "./ActivityForm";
import ActivityAdminCard from "./ActivityAdminCard";


export default function AdminActivityPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [editing, setEditing] = useState<Activity | null>(null);
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    const data = await getAllActivities();
    setActivities(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (data: Activity) => {
    await createActivity(data);
    toast.success("Đã tạo activity");
    setShowForm(false);
    fetchData();
  };

  const handleUpdate = async (data: Activity) => {
    if (!editing?._id) return;
    await updateActivity(editing._id, data);
    toast.success("Đã cập nhật");
    setEditing(null);
    fetchData();
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm("Xóa activity này?")) return;
    await deleteActivity(id);
    toast.success("Đã xóa");
    fetchData();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h2 className="text-2xl font-bold text-[#0C4A6E]">
          Quản lý Activity
        </h2>

        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-[#0284C7] text-white rounded-lg"
        >
          + Thêm Activity
        </button>
      </div>

      {(showForm || editing) && (
        <ActivityForm
          initialData={editing || undefined}
          onSubmit={editing ? handleUpdate : handleCreate}
          onCancel={() => {
            setEditing(null);
            setShowForm(false);
          }}
        />
      )}

      <div className="space-y-4">
        {activities.map((item) => (
          <ActivityAdminCard
            key={item._id}
            data={item}
            onDelete={handleDelete}
            onEdit={() => setEditing(item)}
          />
        ))}
      </div>
    </div>
  );
}
