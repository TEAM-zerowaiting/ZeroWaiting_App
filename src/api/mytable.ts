import { loadCredential } from "../storages/auth"
import { api } from "./instance";

//나의 현재 테이블 내역 불러오기
interface profileDto {
    imgName: string,
    imgPath : string,
    nickname : string
  }
interface reservationDto {
    reservationId : number,
    storeName : string,
    storeCategory : string,
    date : string,
    time : string,
    tableNumber : number,
    occupiedTime : number,
    headCount : number,
    totalPrice : number
}

interface menuDto {
    menuId : number,
    imgName : string,
    imgPath : string,
    dishCategory : string,
    classification : string,
    name : string,
    price : number,
    paymentPrice : number,
    signatureDish : boolean,
    recommendedDish : boolean,
    timeAttack : boolean,
    discountPercent : number,
    timeLimit : number

}

interface MytableResponse {
    profile : profileDto,
    reservation : reservationDto,
    menu : menuDto[]
}

//결제 내역 불러오기
interface paymentReservationDto{
    reservationId : number,
    storeId : number,
    storeName : string,
    storeCategory : string,
    storePhoneNumber : string,
    dateTime : string,
    status : string
}

interface paymentDto {
    paymentId : number,
    totalPaymentPrice : number,
    dateTime : string,
    status : string
}

interface paymentItem {
    reservation : paymentReservationDto,
    payment : paymentDto
}

interface PaymentResponse {
    paymentList : paymentItem[]
}

//주문상세보기
interface detailReservationDto {
    reservationId : number,
    storeId : number,
    storeName : string,
    storeCategory : string,
    storePhoneNumber : string,
    dateTime : string,
    occupiedTime : number,
    headCount : number,
    status : string,
    statusReason : string
}

interface DetailResponse {
    reservation : detailReservationDto,
    payment : paymentDto,
    menu : menuDto[]
}

export async function getMytable() {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.get<MytableResponse>(`/api/mytable`,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===200)
        {
            return response.data;
        }
    } catch (error) {
        alert("나의 테이블 불러오기 실패" + error);
    }
}

export async function getPayment() {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.get<PaymentResponse>(`/api/payment/list`,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===200)
        {
            return response.data;
        }
    } catch (error) {
        alert("결제내역 불러오기 실패" + error);
    }
}

export async function getDetail(reservationId : number) {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.get<DetailResponse>(`/api/reservation/${reservationId}/detail`,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===200)
        {
            return response.data;
        }
    } catch (error) {
        alert("주문 상세 불러오기 실패" + error);
    }
}

export async function deleteReservation(reservationId : number) {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.delete(`/api/reservation/${reservationId}/`,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        })
        if(response.status===204)
        {
            return true;
        }
    } catch (error) {
        alert("거래내역 삭제 실패"+error);
    }
}

