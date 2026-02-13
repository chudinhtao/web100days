import { useState } from 'react';
import { 
  ChevronLeft, ChevronRight, MapPin, Trophy, 
  Hash, Target, AlignLeft, Tag, Calendar, Flag 
} from 'lucide-react';
import type { PlayItem } from '../types/PlayItem'; // Đảm bảo đúng đường dẫn tới type của bạn

interface Props {
  data: PlayItem; 
  onBack: () => void;
}

export const DetailPage = ({ data, onBack }: Props) => {
  const [imgIndex, setImgIndex] = useState(0);

  // 1. Xử lý an toàn mảng hình ảnh
  const images = data.images && data.images.length > 0 ? data.images : [];

  const nextImg = () => {
    if (images.length > 0) setImgIndex((prev) => (prev + 1) % images.length);
  };

  const prevImg = () => {
    if (images.length > 0) setImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // 2. Format Ngày tháng
  const formattedDate = data.activityDate
    ? new Date(data.activityDate).toLocaleDateString('vi-VN', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      })
    : 'Chưa có ngày';

  // 3. Phân loại giao diện theo môn thể thao
  const isFootball = data.type === 'football';
  const themeColor = isFootball ? 'text-green-500 border-green-500 bg-green-500/10' : 'text-blue-500 border-blue-500 bg-blue-500/10';

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-black text-white overflow-hidden animate-fade-in">
      
      {/* ================= CỘT TRÁI: KHU VỰC HÌNH ẢNH ================= */}
      <div className="relative flex-1 flex items-center justify-center bg-[#0a0a0a] group">
        <button onClick={onBack} className="absolute top-6 left-6 z-10 p-3 bg-black/50 hover:bg-white/20 rounded-full transition cursor-pointer backdrop-blur-sm">
          <ChevronLeft size={24} />
        </button>

        {images.length > 0 ? (
          <>
            <img
              src={images[imgIndex]}
              alt={data.title}
              className="max-w-full max-h-full object-contain transition-all duration-500"
            />
            
            {/* Nút Slider */}
            {images.length > 1 && (
              <>
                <button onClick={prevImg} className="absolute left-6 opacity-0 group-hover:opacity-100 p-3 bg-black/60 hover:bg-black/80 rounded-full transition cursor-pointer">
                  <ChevronLeft size={24} />
                </button>
                <button onClick={nextImg} className="absolute right-6 opacity-0 group-hover:opacity-100 p-3 bg-black/60 hover:bg-black/80 rounded-full transition cursor-pointer">
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            {/* Bộ đếm ảnh */}
            <div className="absolute top-6 right-6 bg-black/60 px-4 py-1.5 rounded-full text-sm font-bold tracking-widest border border-white/10 shadow-lg">
              {imgIndex + 1} / {images.length}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-700 gap-4">
            <span className="text-6xl">📸</span>
            <p className="font-medium tracking-wide">Chưa có hình ảnh</p>
          </div>
        )}
      </div>

      {/* ================= CỘT PHẢI: KHU VỰC NỘI DUNG ================= */}
      <aside className="w-full lg:w-[480px] bg-[#121212] p-8 flex flex-col border-l border-white/5 overflow-y-auto">
        
        {/* Badge Môn thể thao */}
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full w-fit mb-6 border ${themeColor}`}>
          <span className={`text-[10px] font-black border-2 rounded-full w-4 h-4 flex items-center justify-center ${themeColor}`}>
            {isFootball ? 'S' : 'B'}
          </span>
          <span className="text-xs font-bold uppercase tracking-widest">
            {isFootball ? 'Soccer' : 'Billiards'}
          </span>
        </div>

        {/* Tiêu đề & Ngày giờ */}
        <h1 className="text-3xl font-bold mb-3 tracking-tight leading-snug text-white">
          {data.title}
        </h1>
        <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
          <Calendar size={14} />
          <span className="font-medium capitalize">{formattedDate}</span>
        </div>

        {/* Nội dung bài viết */}
        <p className="text-gray-300 leading-relaxed text-base mb-6 whitespace-pre-wrap">
          "{data.content}"
        </p>

        {/* Mảng Tags */}
        {data.tags && data.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {data.tags.map((tag, idx) => (
              <span key={idx} className="flex items-center gap-1 text-xs text-gray-400 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md border border-white/10 transition cursor-default">
                <Tag size={12} /> {tag}
              </span>
            ))}
          </div>
        )}

        {/* ================= KHU VỰC CHI TIẾT THEO MÔN ================= */}
        
        {/* 1. NẾU LÀ BÓNG ĐÁ */}
        {isFootball && data.footballDetails && (
          <div className="mt-4 mb-8 bg-[#1a1a1a] border border-gray-800 rounded-xl p-5 shadow-lg">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Trophy size={14} className="text-green-500" /> Match Result
            </h3>
            
            {/* Bảng tỉ số 2 đội */}
            <div className="flex justify-between items-center bg-[#111] p-4 rounded-lg border border-gray-800 mb-4">
              <div className="text-center flex-1">
                <p className="text-sm font-bold text-gray-300 truncate">{data.footballDetails.teamAName || 'Team A'}</p>
              </div>
              <div className="flex items-center gap-3 px-4">
                <span className="text-3xl font-black text-white">{data.footballDetails.scoreA ?? 0}</span>
                <span className="text-gray-600 font-bold">-</span>
                <span className="text-3xl font-black text-white">{data.footballDetails.scoreB ?? 0}</span>
              </div>
              <div className="text-center flex-1">
                <p className="text-sm font-bold text-gray-300 truncate">{data.footballDetails.teamBName || 'Team B'}</p>
              </div>
            </div>

            <div className="space-y-3">
              <StatItem icon={<Hash size={16} />} label="Thể thức" value={data.footballDetails.matchType || 'Không rõ'} />
              <StatItem icon={<Target size={16} />} label="Bàn thắng cá nhân" value={`${data.footballDetails.goals || 0} bàn`} highlight />
              <StatItem icon={<Flag size={16} />} label="Kết quả" value={data.footballDetails.result?.toUpperCase() || 'N/A'} 
                color={data.footballDetails.result === 'win' ? 'text-green-400' : data.footballDetails.result === 'loss' ? 'text-red-400' : 'text-gray-400'} 
              />
            </div>
          </div>
        )}

        {/* 2. NẾU LÀ BILLIARDS */}
        {!isFootball && data.billiardsDetails && (
          <div className="mt-4 mb-8 bg-[#1a1a1a] border border-gray-800 rounded-xl p-5 shadow-lg">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Trophy size={14} className="text-blue-500" /> Match Stats
            </h3>

            {/* Bảng tỉ số Billiards */}
            <div className="flex justify-center items-center gap-8 bg-[#111] p-4 rounded-lg border border-gray-800 mb-4">
              <div className="text-center">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Thắng</p>
                <span className="text-3xl font-black text-green-500">{data.billiardsDetails.racksWon ?? 0}</span>
              </div>
              <div className="w-px h-10 bg-gray-800"></div>
              <div className="text-center">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Thua</p>
                <span className="text-3xl font-black text-red-500">{data.billiardsDetails.racksLost ?? 0}</span>
              </div>
            </div>

            <div className="space-y-3">
              <StatItem icon={<Hash size={16} />} label="Chế độ chơi (Mode)" value={data.billiardsDetails.mode || 'Không rõ'} />
            </div>

            {/* Ghi chú kỹ thuật */}
            {data.billiardsDetails.note && (
              <div className="mt-4 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                <h4 className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
                  <AlignLeft size={14} /> Kỹ thuật / Ghi chú
                </h4>
                <p className="text-sm text-gray-300 italic">"{data.billiardsDetails.note}"</p>
              </div>
            )}
          </div>
        )}

        {/* Địa điểm */}
        <div className="mt-auto pt-6 border-t border-white/5">
          {data.location ? (
            <StatItem icon={<MapPin size={18} />} label="Địa điểm" value={data.location} />
          ) : (
             <p className="text-sm text-gray-600 italic">Không có thông tin địa điểm</p>
          )}
        </div>
      </aside>
    </div>
  );
};

// --- Sub-component: Dòng thông số ---
const StatItem = ({ icon, label, value, highlight, color }: { icon: any; label: string; value: string; highlight?: boolean; color?: string }) => (
  <div className="flex justify-between items-center text-sm py-1">
    <div className="flex items-center gap-3 text-gray-400">
      {icon}
      <span>{label}</span>
    </div>
    <span className={`font-semibold text-right max-w-[200px] truncate ${highlight ? 'text-white' : color || 'text-gray-300'}`} title={value}>
      {value}
    </span>
  </div>
);