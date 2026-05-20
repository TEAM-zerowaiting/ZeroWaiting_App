import { loadCredential } from "../storages/auth"
import { api } from "./instance"

//찜한 가게 불러오기
interface wishStoreDto {
    dibs : number,
    storeId : number,
    name : string,
    distance : number,
    category : string,
    imgName : string,
    imgPath : string
  }
  
interface WishResponse {
    wishAll : wishStoreDto[]
  }

export async function makeWish(storeId : number) {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.post(`/api/store/${storeId}/wish`,{},{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===201)
        {
            return true;
        }
    } catch (error) {
        alert("찜하기 실패"+error);
    }
}

export async function deleteWish(wishId : number) {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.delete(`/api/store/wish/${wishId}`,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===204)
        {
            return true;
        }
    } catch (error) {
        alert("찜 삭제하기 실패" + error);
    }
}

export async function getWish() {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.get<WishResponse>(`/api/stores/wish`,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===200)
        {
            return response.data;
        }
    } catch (error) {
        alert("찜한 내역 불러오기 실패" + error);
    }
}