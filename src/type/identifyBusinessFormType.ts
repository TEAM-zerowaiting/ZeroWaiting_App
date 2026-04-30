// 상태 타입
export interface IB_FormState {
  business_number: string;
  shop_name: string;
  exponent: string;
  adress: string;
}

// 액션 타입
export type IB_FormAction =
  | { type: 'SET_BUSINESS_NUMBER'; payload: string }
  | { type: 'SET_SHOP_NAME'; payload: string }
  | { type: 'SET_EXPONENT'; payload: string }
  | { type: 'SET_ADRESS'; payload: string }

