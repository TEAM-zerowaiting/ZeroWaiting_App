import { authFormAction, authFormState } from '../type/authFormType';

// 초기 상태
export const initialAuthState: authFormState = {
  email: '',
  password: '',
  passwordConfirm: '',
  nickName: '',
  phoneFirst: '',
  phoneSecond: '',
  phoneThird: '',
};

// 리듀서 함수
export function authFormReducer(state: authFormState, action: authFormAction): authFormState {
  switch (action.type) {
    case 'SET_EMAIL':
      return { ...state, email: action.payload };
    case 'SET_PASSWORD':
      return { ...state, password: action.payload };
    case 'SET_PASSWORD_CONFIRM':
      return { ...state, passwordConfirm: action.payload };
    case 'SET_NICKNAME':
      return { ...state, nickName: action.payload };
    case 'SET_PHONE_FIRST':
      return { ...state, phoneFirst: action.payload };
    case 'SET_PHONE_SECOND':
      return { ...state, phoneSecond: action.payload };
    case 'SET_PHONE_THIRD':
      return { ...state, phoneThird: action.payload };
    default:
      return state;
  }
}
