// types.ts

// Định nghĩa các type cố định (Union Types) để tránh gõ sai chính tả
export type ActivityType = 'football' | 'billiards';
export type MatchResult = 'win' | 'draw' | 'loss';

// Interface cho chi tiết trận Bóng đá
export interface FootballDetails {
  teamAName?: string;
  teamBName?: string;
  scoreA?: number;
  scoreB?: number;
  matchType?: string; // VD: '5v5', '7v7'
  goals?: number;
  result?: MatchResult;
}

// Interface cho chi tiết trận Billiards
export interface BilliardsDetails {
  mode?: string; // VD: '8-ball', 'Carom'
  racksWon?: number;
  racksLost?: number;
  note?: string;
}

// Interface chính cho Bài viết (Map 1:1 với MongoDB Schema)
export interface PlayItem {
  _id?: string;           // MongoDB trả về _id (có thể đổi thành id nếu bạn map lại ở Axios)
  authorId?: string;      // Có thể là string hoặc user object nếu bạn dùng .populate()
  type?: ActivityType;    // Thay cho 'category' cũ
  title?: string;
  content?: string;
  images?: string[];      // Thay imageUrl: string bằng mảng images vì có thể có nhiều ảnh
  location?: string;     // Dấu ? nghĩa là không bắt buộc (optional)
  activityDate?: string;  // Fetch từ API về thường là chuỗi ISO (VD: "2026-02-13T...")
  tags?: string[];

  // Chứa chi tiết riêng của từng môn (Sẽ trả về undefined nếu môn đó không dùng)
  footballDetails?: FootballDetails;
  billiardsDetails?: BilliardsDetails;

  // Các trường do Mongoose tự sinh ra (timestamps)
  createdAt?: string;
  updatedAt?: string;
}