interface ActivityType {
	_id:string;
  authorId: string;
  type: string;

  title: string;
  content: string;

  images: string[];

  location: string;
  activityDate: string;
  tags: string[];

  teamAName?: string;
  teamBName?: string;
  scoreA?: string;
  scoreB?: string;
  matchType?: string;

  goals?: string;
  result?: string;

  mode?: string;
  racksWon?: string;
  racksLost?: string;
  note?: string;
}
export type Activity = Partial<ActivityType>;