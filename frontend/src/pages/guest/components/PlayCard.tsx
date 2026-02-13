import type { PlayItem } from "../types/PlayItem";
import { GiSoccerBall } from 'react-icons/gi';
import { MdSportsBaseball } from 'react-icons/md';

export const PlayCard = ({ item }: { item: PlayItem }) => {
  // Trích xuất icon tùy theo môn thể thao
  const Icon = item.type === 'football' ? GiSoccerBall : MdSportsBaseball;
  const isFootball = item.type === 'football';

  // Lấy ảnh đầu tiên, nếu không có thì dùng ảnh mặc định gradient đen
  const imageUrl = item.images && item.images.length > 0 
    ? item.images[0] 
    : 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop';

  return (
    // Class rounded-3xl tạo độ cong lớn giống trong hình ảnh mẫu
    <div className="relative group w-full rounded-3xl overflow-hidden bg-[#151515] shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
      
      {/* ẢNH BACKGROUND (h-auto để nó tự động cao/thấp tạo hiệu ứng lộn xộn của Pinterest) */}
      <img 
        src={imageUrl} 
        alt={item.title} 
        className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105" 
        loading="lazy"
      />

      {/* LỚP PHỦ MỜ (Gradient) để làm nổi bật cái hộp text ở dưới */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

      {/* HỘP TEXT NỔI LƠ LỬNG Ở ĐÁY ẢNH */}
      <div className="absolute bottom-3 left-3 right-3">
        <div className="bg-[#1a1a1a]/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/5 flex items-center justify-between gap-3 shadow-lg transition-colors group-hover:bg-[#222]/90">
          
          {/* Tiêu đề (Bị giới hạn 2 dòng để không vỡ layout) */}
          <p className="text-gray-100 text-sm font-medium leading-tight line-clamp-2">
            {item.title}
          </p>

          {/* Icon tròn nhỏ góc phải */}
          <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-black/50 border border-white/10 ${isFootball ? 'text-green-400' : 'text-blue-400'}`}>
            <Icon size={14} />
          </div>
          
        </div>
      </div>

    </div>
  );
};