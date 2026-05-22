export interface profile{
    imgName: string;
    imgPath: string;
    nickname: string;
    email: string;
    phoneNumber: string;
}
export interface announcement{
    announcementId: number;
    title: string;
    date: string;
}

export interface announcementDetail{
    announcementId: number;
    title: string;
    date: string;
    text: string;
    imgName: string;
    imgPath: string;
}