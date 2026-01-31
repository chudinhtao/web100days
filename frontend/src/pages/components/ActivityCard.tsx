import type { Activity } from "../types/Activity";


type Props = {
  data: Activity;
};

export default function ActivityFeedCard({ data }: Props) {
  return (
    <div
      className="
        bg-[#BAE6FD]/40 rounded-2xl p-6 space-y-4
        border border-[#0284C7]/20
        shadow-sm hover:shadow-md transition
      "
    >
      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold text-[#0C4A6E]">
            {data.title}
          </h2>
          <p className="text-sm text-[#0C4A6E]/70">
            📍 {data.location} • 🕒 {data.activityDate}
          </p>
        </div>

        <span
          className="
            px-3 py-1 text-xs rounded-full
            bg-[#0284C7]/15 text-[#0284C7]
            font-medium
          "
        >
          {data.type}
        </span>
      </div>

      {/* CONTENT */}
      <p className="text-[#0C4A6E] leading-relaxed">
        {data.content}
      </p>

      {/* IMAGES */}
      {data?.images && data.images?.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {data.images.map((img, i) => (
            <img
              key={i}
              src={img}
              className="
                h-32 w-full object-cover rounded-xl
                border border-[#0284C7]/30
              "
            />
          ))}
        </div>
      )}

      {/* FOOTBALL */}
      {(data.teamAName || data.teamBName) && (
        <div
          className="
            rounded-xl p-4
            bg-[#F0F9FF]
            border border-[#0284C7]/25
            space-y-1
          "
        >
          <p className="text-center text-lg font-semibold text-[#0C4A6E]">
            {data.teamAName} {data.scoreA} - {data.scoreB} {data.teamBName}
          </p>

          <div className="flex justify-center gap-4 text-sm text-[#0C4A6E]/70">
            {data.matchType && <span>⚽ {data.matchType}</span>}
            {data.result && (
              <span className="text-[#0284C7] font-medium">
                🏆 {data.result}
              </span>
            )}
          </div>

          {data.goals && (
            <p className="text-sm text-center text-[#0C4A6E]/80">
              🎯 Bàn thắng: {data.goals}
            </p>
          )}
        </div>
      )}

      {/* BILLIARD */}
      {data.mode && (
        <div
          className="
            rounded-xl p-4
            bg-[#F0F9FF]
            border border-[#0284C7]/25
            space-y-1
          "
        >
          <p className="text-[#0C4A6E]">
            🎱 Mode:{" "}
            <b className="text-[#0284C7]">{data.mode}</b>
          </p>
          <p className="text-[#0C4A6E]/80">
            🏆 Thắng: {data.racksWon} | ❌ Thua: {data.racksLost}
          </p>
          {data.note && (
            <p className="text-[#0C4A6E]/70">📝 {data.note}</p>
          )}
        </div>
      )}

      {/* TAGS */}
      {data.tags&&data.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {data.tags.map((tag, i) => (
            <span
              key={i}
              className="
                text-xs px-3 py-1 rounded-full
                bg-[#0284C7]/15
                text-[#0284C7]
              "
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
