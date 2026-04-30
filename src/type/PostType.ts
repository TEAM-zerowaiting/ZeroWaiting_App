import { MenuItem } from './inputInformationOfShopType';

// WritePostInfo
export interface WPI_FormState {
  images: string[];
  shop_name: string;
  title: string;
  text: string;
  keywords: string[];
  //User 객체
}
export interface orderedMenuItem extends MenuItem {
  id: string;
}
export type WPI_FormAction =
  | { type: 'SET_IMAGES'; payload: string[] }
  | { type: 'SET_SHOP_NAME'; payload: string }
  | { type: 'SET_TITLE'; payload: string }
  | { type: 'SET_TEXT'; payload: string }
  | { type: 'ADD_KEYWORD'; payload: string }
  | { type: 'REMOVE_KEYWORD'; payload: number }



// PostsScreen
export interface PostSummary {
  id: string;
  thumbnail: string; // 대표 이미지
  createdAt: string;
}

//PostDetailScreen
export interface PostDetail extends PostSummary {
  images: string[];
  rating: number;
  title: string;
  text: string;
  like: number;
  comments: Comment[];
}

