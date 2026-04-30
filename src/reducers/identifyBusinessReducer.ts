import { IB_FormAction, IB_FormState } from '../type/identifyBusinessFormType';

// 초기 상태
export const initial_IB_State: IB_FormState = {
  business_number: '',
  shop_name: '',
  exponent: '',
  adress: '',
};

// 리듀서 함수
export function IB_FormReducer(state: IB_FormState, action: IB_FormAction): IB_FormState {
  switch (action.type) {
    case 'SET_BUSINESS_NUMBER':
      return { ...state, business_number: action.payload };
    case 'SET_SHOP_NAME':
      return { ...state, shop_name: action.payload };
    case 'SET_EXPONENT':
      return { ...state, exponent: action.payload };
    case 'SET_ADRESS':
      return { ...state, adress: action.payload };
    default:
      return state;
  }
}
