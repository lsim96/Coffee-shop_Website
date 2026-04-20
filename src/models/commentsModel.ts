export interface Comment {
  id: number;
  author: string;
  text: string;
  timestamp: string;
  replies?: Comment[];
}
