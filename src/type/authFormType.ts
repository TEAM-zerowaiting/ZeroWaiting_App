// 상태 타입
export interface authFormState {
  email: string;
  password: string;
  passwordConfirm: string;
  nickName: string;
  phoneFirst: string;
  phoneSecond: string,
  phoneThird: string
}

// 액션 타입
export type authFormAction =
  | { type: 'SET_EMAIL'; payload: string }
  | { type: 'SET_PASSWORD'; payload: string }
  | { type: 'SET_PASSWORD_CONFIRM'; payload: string }
  | { type: 'SET_NICKNAME'; payload: string }
  | { type: 'SET_PHONE_FIRST'; payload: string }
  | { type: 'SET_PHONE_SECOND'; payload: string }
  | { type: 'SET_PHONE_THIRD'; payload: string };

