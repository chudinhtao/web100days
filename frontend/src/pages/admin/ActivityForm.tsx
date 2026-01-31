import { useState } from "react";
import type { Activity } from "../types/Activity";

type Props = {
  initialData?: Activity;
  onSubmit: (data: Activity) => void;
  onCancel: () => void;
};

export default function ActivityForm({
  initialData,
  onSubmit,
  onCancel,
}: Props) {
  const [form, setForm] = useState<Activity>({
	
    authorId: initialData?.authorId || "admin",
    type: initialData?.type || "",
    title: initialData?.title || "",
    content: initialData?.content || "",
    images: initialData?.images || [],
    location: initialData?.location || "",
    activityDate: initialData?.activityDate || "",
    tags: initialData?.tags || [],
    teamAName: initialData?.teamAName || "",
    teamBName: initialData?.teamBName || "",
    scoreA: initialData?.scoreA || "",
    scoreB: initialData?.scoreB || "",
    matchType: initialData?.matchType || "",
    goals: initialData?.goals || "",
    result: initialData?.result || "",
    mode: initialData?.mode || "",
    racksWon: initialData?.racksWon || "",
    racksLost: initialData?.racksLost || "",
    note: initialData?.note || "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white p-6 rounded-xl space-y-4">
      <h3 className="text-lg font-bold text-[#0C4A6E]">
        {initialData ? "Sửa Activity" : "Thêm Activity"}
      </h3>

      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="input" />
      <textarea name="content" value={form.content} onChange={handleChange} placeholder="Content" className="input" />
      <input name="type" value={form.type} onChange={handleChange} placeholder="Type" className="input" />
      <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className="input" />
      <input name="activityDate" value={form.activityDate} onChange={handleChange} placeholder="Date" className="input" />

      <div className="flex gap-2 justify-end">
        <button onClick={onCancel} className="px-4 py-2 rounded bg-gray-100">
          Hủy
        </button>
        <button
          onClick={() => onSubmit(form)}
          className="px-4 py-2 rounded bg-[#0284C7] text-white"
        >
          Lưu
        </button>
      </div>
    </div>
  );
}
