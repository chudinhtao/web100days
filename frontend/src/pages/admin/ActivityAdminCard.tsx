import type { Activity } from "../types/Activity";

type Props = {
  data: Activity;
  onDelete: (id?: string) => void;
  onEdit: () => void;
};

export default function ActivityAdminCard({ data, onDelete ,onEdit}: Props) {
  return (
    <div
      className="
        bg-white rounded-xl p-5
        border border-[#0284C7]/20
        shadow-sm
      "
    >
      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-[#0C4A6E]">
            {data.title}
          </h3>
          <p className="text-sm text-[#0C4A6E]/70">
            {data.type} • {data.activityDate}
          </p>
        </div>
<button
  onClick={onEdit}
  className="px-3 py-1 text-sm bg-[#BAE6FD] text-[#0284C7] rounded"
>
  Sửa
</button>
        <button
          onClick={() => onDelete(data._id)}
          className="
            px-3 py-1 text-sm rounded-lg
            bg-red-50 text-red-600
            hover:bg-red-100
          "
        >
          Xóa
        </button>
      </div>

      {/* BODY */}
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <p><b>Location:</b> {data.location}</p>
        <p><b>Author:</b> {data.authorId}</p>
        <p><b>Tags:</b> {data.tags?.join(", ")}</p>

        {data.teamAName && (
          <p className="col-span-2">
            ⚽ {data.teamAName} {data.scoreA} - {data.scoreB} {data.teamBName}
          </p>
        )}

        {data.mode && (
          <p className="col-span-2">
            🎱 {data.mode} | Thắng: {data.racksWon} | Thua: {data.racksLost}
          </p>
        )}

        {data.note && (
          <p className="col-span-2 text-[#0C4A6E]/70">
            📝 {data.note}
          </p>
        )}
      </div>
    </div>
  );
}
