export interface Post {
  _id: string;
  anonymousId: string;
  city: string;
  content: string;
  category: string;
  upvotes: number;
  downvotes: number;
  score: number;
  createdAt: string;
  reportedCount: number;
  isHidden: boolean;
  votedBy: string[];
  reportedBy: string[];
}
