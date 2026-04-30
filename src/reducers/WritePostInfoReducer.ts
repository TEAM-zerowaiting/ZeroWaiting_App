import { WPI_FormAction, WPI_FormState } from '../type/PostType';

export const initial_WPI_State: WPI_FormState = {
  images: [],
  shop_name: '',
  title: '',
  text: '',
  keywords: [],
};

export function WPI_FormReducer(state: WPI_FormState, action: WPI_FormAction): WPI_FormState {
  switch (action.type) {
    case 'SET_IMAGES':
      return { ...state, images: action.payload };
    case 'SET_SHOP_NAME':
      return { ...state, shop_name: action.payload };
    case 'SET_TITLE':
      return { ...state, title: action.payload };
    case 'SET_TEXT':
      return { ...state, text: action.payload };
          case 'ADD_KEYWORD':
      if (state.keywords.length >= 5 || !action.payload.trim()) {return state;}
      else {
        return {
          ...state,
          keywords: [...state.keywords, action.payload.trim()],
        };
      }
    case 'REMOVE_KEYWORD':
      return {
        ...state,
        keywords: state.keywords.filter((_, index) => index !== action.payload),
      };
  }
}
