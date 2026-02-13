import { useEffect, useState } from 'react';
import type { PlayItem } from '../types/PlayItem';
import { PlayCard } from './PlayCard';
import { ProgressCircle } from './ProgressCircle';
import { DetailPage } from './DetailPage';
import { getAllActivities } from '../../../api/user.api';
import toast from 'react-hot-toast';

import { FiGrid } from 'react-icons/fi';
import { GiSoccerBall } from 'react-icons/gi';
import { MdSportsBaseball } from 'react-icons/md';

export default function Dashboard() {
  const [activities, setActivities] = useState<PlayItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<PlayItem | null>(null);
  const [filter, setFilter] = useState<'all' | 'football' | 'billiards'>('all');

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const data = await getAllActivities();
      setActivities(data);
    } catch (err) {
      toast.error('Không tải được danh sách hoạt động');
    } finally {
      setLoading(false);
    }
  };

  const filteredActivities = activities.filter(item => {
    if (filter === 'all') return true;
    return item.type === filter;
  });

  if (selectedActivity) {
    return <DetailPage data={selectedActivity} onBack={() => setSelectedActivity(null)} />;
  }

  return (
    <div className="flex h-screen bg-[#0b0b0b] text-gray-300">

      {/* SIDEBAR DESKTOP (Giữ nguyên) */}
      <aside className="hidden lg:flex w-72 fixed left-0 top-0 h-screen bg-[#111] border-r border-gray-800 p-8 flex-col gap-12">
        <div>
          <h2 className="text-lg font-semibold text-white mb-6">Filter Activities</h2>
          <div className="flex flex-col gap-3 text-sm font-medium">
            <button onClick={() => setFilter('all')} className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition ${filter === 'all' ? 'bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'bg-[#1a1a1a] hover:bg-[#222] hover:text-white'}`}>
              <FiGrid size={18} /> All Activities
            </button>
            <button onClick={() => setFilter('football')} className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition ${filter === 'football' ? 'bg-green-500 text-black font-bold shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'bg-[#1a1a1a] hover:bg-[#222] hover:text-green-400'}`}>
              <GiSoccerBall size={18} /> Soccer
            </button>
            <button onClick={() => setFilter('billiards')} className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition ${filter === 'billiards' ? 'bg-blue-500 text-black font-bold shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'bg-[#1a1a1a] hover:bg-[#222] hover:text-blue-400'}`}>
              <MdSportsBaseball size={18} /> Billiards
            </button>
          </div>
        </div>
        <ProgressCircle currentDay={activities.length} totalDays={100} streak={5} />
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 lg:ml-72 flex flex-col h-screen">

        {/* MOBILE FILTER BAR (Giữ nguyên) */}
        <div className="lg:hidden p-4 border-b border-gray-800 bg-[#0f0f0f] flex gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <button onClick={() => setFilter('all')} className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition shrink-0 ${filter === 'all' ? 'bg-white text-black' : 'bg-[#1a1a1a] text-gray-400'}`}>
            <FiGrid /> All
          </button>
          <button onClick={() => setFilter('football')} className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition shrink-0 ${filter === 'football' ? 'bg-green-500 text-black' : 'bg-[#1a1a1a] text-gray-400'}`}>
            <GiSoccerBall /> Soccer
          </button>
          <button onClick={() => setFilter('billiards')} className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition shrink-0 ${filter === 'billiards' ? 'bg-blue-500 text-black' : 'bg-[#1a1a1a] text-gray-400'}`}>
            <MdSportsBaseball /> Billiards
          </button>
        </div>

        {/* SCROLLABLE CONTENT - Vùng chứa Masonry Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

          <h1 className="text-3xl font-semibold text-white mb-8 px-2">Home</h1>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            /* ========================================= */
            /* BỐ CỤC MASONRY (PINTEREST STYLE) Ở ĐÂY     */
            /* ========================================= */
            <div className="columns-1 sm:columns-2 md:columns-3 xl:columns-4 gap-4 md:gap-6 space-y-4 md:space-y-6">
              
              {filteredActivities.length > 0 ? (
                filteredActivities.map((item) => (
                  /* break-inside-avoid là class cực quan trọng để các thẻ không bị cắt đôi giữa 2 cột */
                  <div
                    key={item._id}
                    onClick={() => setSelectedActivity(item)}
                    className="break-inside-avoid w-full cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <PlayCard item={item} />
                  </div>
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center text-gray-500 mt-20 p-10 border-2 border-dashed border-gray-800 rounded-3xl break-inside-avoid">
                  <span className="text-5xl mb-4">📭</span>
                  <span className="text-lg">Chưa có hoạt động nào.</span>
                </div>
              )}

            </div>
          )}

        </div>
      </main>
    </div>
  );
}