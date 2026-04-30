import { IIOS_FormAction, IIOS_FormState } from '../type/inputInformationOfShopType';

// 시간 초기화 함수
const setHour = () => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
};

// 초기 상태
export const initial_IIOS_State: IIOS_FormState = {
  shop_images: [],
  shop_name: '',
  facility: {
    ev: false,
    roof_top: false,
    terrace: false,
    view: false,
    photo_zone: false,
    birthday_event: false,
    self_bar: false,
    vegetarian_diet: false,
    night: false,
    open_all_year: false,
    parking: false,
    valet: false,
    corkage: false,
    corkage_free: false,
    kids: false,
    coronation: false,
    animal: false,
    group: false,
    package: false,
    delivery: false,
    wifi: false,
  },
  shop_category: '',
  time_attack_event: '',
  shop_information: '',
  location: '',
  location_explanation: '',
  phone_number: '',
  guide: '',
  business_time: Array(7).fill(null).map(() => [setHour(), setHour()]),
  break_time: Array(7).fill(null).map(() => [setHour(), setHour()]),
  regular_holiday: '',
  keywords: [],
  maximun_group: '',
  homepage: '',
  menus: [],
};


// 리듀서 함수
export function IIOS_FormReducer(state: IIOS_FormState, action: IIOS_FormAction): IIOS_FormState {
  switch (action.type) {
    case 'SET_SHOP_IMAGES':
      return { ...state, shop_images: action.payload };
    case 'SET_SHOP_NAME':
      return { ...state, shop_name: action.payload };
    case 'SET_TIME_ATTACK_EVENT':
      return { ...state, time_attack_event: action.payload };
    case 'SET_SHOP_INFORMATION':
      return { ...state, shop_information: action.payload };
    case 'SET_LOCATION_EXPLANATION':
      return { ...state, location_explanation: action.payload };
    case 'SET_PHONE_NUMBER':
      return { ...state, phone_number: action.payload };
    case 'SET_GUIDE':
      return { ...state, guide: action.payload };
    case 'BUSINESS_TIME': {
      const updatedBusinessTime = [...state.business_time];
      const currentDay = updatedBusinessTime[action.payload.dayIndex] || [null, null];
      const newTimeRange =
        action.payload.timeType === 'start'
          ? [action.payload.time, currentDay[1]]
          : [currentDay[0], action.payload.time];
      updatedBusinessTime[action.payload.dayIndex] = newTimeRange;
      /*
      currentDay = [09:00, 18:00]
      timeType = 'start'
      time = 08:30

      → newTimeRange = [08:30, 18:00]
      */
      return {
        ...state,
        business_time: updatedBusinessTime,
      };
    }
    case 'BREAK_TIME': {
      const updatedBreakTime = [...state.break_time];
      const currentDay = updatedBreakTime[action.payload.dayIndex] || [null, null];
      const newTimeRange =
        action.payload.timeType === 'start'
          ? [action.payload.time, currentDay[1]]
          : [currentDay[0], action.payload.time];
      updatedBreakTime[action.payload.dayIndex] = newTimeRange;
      return {
        ...state,
        break_time: updatedBreakTime,
      };
    }
    case 'REGULAR_HOLIDAY':
      return { ...state, regular_holiday: action.payload };
    case 'SET_CATEGORY':
      return { ...state, shop_category: action.payload };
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
    case 'SET_MAXIMUN_GROUP':
      return { ...state, maximun_group: action.payload };
    case 'SET_HOMEPAGE':
      return { ...state, homepage: action.payload };
    case 'SET_FACILITY':
      return {
        ...state,
        facility: {
          ...state.facility,
          [action.payload.key]: action.payload.value,
        },
      };
    case 'ADD_MENU':
      if (state.menus.length >= 50) {return state;}
      return { ...state, menus: [...state.menus, action.payload] };
    case 'REMOVE_MENU':
      return { ...state, menus: state.menus.filter((_, i) => i !== action.payload) };
    case 'UPDATE_MENU':
      return {
        ...state,
        menus: state.menus.map((menu, idx) =>
          idx === action.payload.index
            ? { ...menu, [action.payload.field]: action.payload.value }
            : menu
        ),
      };
    default:
    return state;
  }
}
