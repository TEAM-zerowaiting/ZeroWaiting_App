// 상태 타입
export interface ShopFacility {
  ev: boolean;
  roof_top: boolean;
  terrace: boolean;
  view: boolean;
  photo_zone: boolean;
  birthday_event: boolean;
  self_bar: boolean;
  vegetarian_diet: boolean;
  night: boolean;
  open_all_year: boolean;
  parking: boolean;
  valet: boolean;
  corkage: boolean;
  corkage_free: boolean;
  kids: boolean;
  coronation: boolean;
  animal: boolean;
  group: boolean;
  package: boolean;
  delivery: boolean;
  wifi: boolean;
}

export interface MenuItem {
  id: string;
  image: string;        // 메뉴 사진 URI
  name: string;         // 메뉴 이름
  description: string;  // 메뉴 설명
  price: string;        // 가격
}

export interface IIOS_FormState {
  shop_images: string[];
  shop_name: string;
  shop_information: string;
  shop_category: string;
  facility: ShopFacility;
  time_attack_event: string;
  location: string;
  location_explanation: string;
  phone_number: string;
  business_time: Date[][];
  break_time: Date[][];
  regular_holiday: string;
  guide: string;
  keywords: string[];
  maximun_group: string;
  homepage: string;
  menus: MenuItem[];
}

export type IIOS_FormAction =
  // 가게 시설
  | { type: 'SET_SHOP_IMAGES'; payload: string[] }
  | { type: 'SET_SHOP_NAME'; payload: string }
  | { type: 'SET_CATEGORY'; payload: string }
  // 타임어택 이벤트
  | { type: 'SET_TIME_ATTACK_EVENT'; payload: string }
  // 가게 정보
  | { type: 'SET_SHOP_INFORMATION'; payload: string }
  // 가게 주소 설명 찾아오는 길 등
  | { type: 'SET_LOCATION'; payload: string }
  | { type: 'SET_LOCATION_EXPLANATION'; payload: string }
  // 가게 전화번호
  | { type: 'SET_PHONE_NUMBER'; payload: string }
  // 가게 설명
  | { type: 'SET_GUIDE'; payload: string }
  | { type: 'ADD_KEYWORD'; payload: string }
  | { type: 'REMOVE_KEYWORD'; payload: number }
  | {
    type: 'BUSINESS_TIME';
    payload: {
      dayIndex: number;
      timeType: 'start' | 'end';
      time: Date;
    };
  }
  | {
    type: 'BREAK_TIME';
    payload: {
      dayIndex: number;
      timeType: 'start' | 'end';
      time: Date;
    };
  }
  | { type: 'REGULAR_HOLIDAY'; payload: string }
  // 최대 수용 인원
  | { type: 'SET_MAXIMUN_GROUP'; payload: string }
  //홈페이지 주소
  | { type: 'SET_HOMEPAGE'; payload: string }
  // 편의 시설
  | {
      type: 'SET_FACILITY';
      payload: { key: keyof ShopFacility; value: boolean };
    }
  | { type: 'ADD_MENU'; payload: MenuItem }
  | { type: 'REMOVE_MENU'; payload: number }
  | { type: 'UPDATE_MENU'; payload: { index: number; field: keyof MenuItem; value: string } };
