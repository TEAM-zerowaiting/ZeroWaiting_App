export interface store{
    storeId: number;
    isActive: boolean;
    name: string;
    category: string;
    distance: number;
    todayOpeningTime: string;
    event: string;
    intro: string;
    amenities: string[];
    isDibs: boolean;
    longitude: number;
    latitude: number;
    thumbnails:{
        imgName: string;
        imgPath: string;
    }[];

}
