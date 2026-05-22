export interface storeInfoHome {
  storeId: number;
  name: string;
  isTimeAttack: boolean;
  isDibs: boolean;
  dibsCount: number;
  category: string;
  intro: string;
  discountEvent: string;
  address: string;
  addressDetail: string;
  phoneNumber: string;
  openingTime: openingTime[];
  amenities: string[];
}

export interface storeInfo {
    storeId: number;
    address: string;
    addressDetail: string;
    intro: string;
    phoneNumber: string;
    note: string;
    closeDate: string;
    isActive: boolean;
    openingTime: openingTime[];
    paymentMethods:{
        paymentMethodId: number;
        paymentMethodName: string;
    }[];
    amenities:{
        amenityId: number;
        amenity: string;
    }[];
}

export interface openingTime{
    day: string;
    openTime: string;
    closeTime: string;
    breakStartTime: string;
    breakEndTime: string;
    lastOrder: string;
}

export interface discountEvent{
    discountEventId: number;
    title: string;
    text: string;
}
export interface menu{ // 타임 어택 정보 불러오기
    menuId: number;
    imgName: string;
    imgPath: string;
    dishCategory: string;
    classification: string;
    name: string;
    description: string;
    price: number;
    signatureDish: boolean;
    recommendedDish: boolean;
    timeAttack:boolean;
    discountPercent: number;
    timeLimit: number;
}
export interface storeTable{ // 금일 예약 가능한 테이블 및 시간대
    tableId: number;
    tableNumber: number;
    tableName: string;
    startX: number;
    startY: number;
    endX: number;
    endY: number;
    tableCapacity: number;
    minimumOrderAmount: number;
    canReserve: boolean;
    timeslotDtoList:{
        timeslotId: number;
        dateTime: Date;
        isActive: number;
    }
}