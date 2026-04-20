export interface Coffee {
  id: string;
  variety: string;
  altitude: number;
  roastDate: string;
  tasteProfile: string[];
  roast: string;
  process: string;
  imageUrl: string;
  price: number;
  originRegion: string;
  originCountry: string;
  createdAt: string;

  inCart: boolean;
  quantity: number;
}
