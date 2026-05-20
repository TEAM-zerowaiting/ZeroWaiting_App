import { loadCredential } from "../storages/auth"
import { api } from "./instance"

interface store {
    storeId : number,
    name : string,
    distance : number, // km로 변경
    event : string,
    intro : string,
    imgName : string,
    imgPath : string
  }
  
  interface TimeAttackResponse {
    timeAttackStores : store[]
  }
  
  interface DiscountResponse {
    discountEventStore : store[]
  }
  
  interface NewStoreResponse {
    newStore : store[]
  }
  
  interface PriceRangeStoreResponse {
      priceRangeStores : store[]
  }
  
  interface RecentVisitedStoreResponse {
    recentVisitedStore : store[]
  }


export async function getTimeAttackStore()
{
  const longitude=0;
  const latitude=0;
  const accessToken=await loadCredential('access-token');
  try {
    const response = await api.get<TimeAttackResponse>(`/api/stores/time-attack?longitude=${longitude}&latitude=${latitude}`,{
      headers : 
      {
        Authorization : `Bearer ${accessToken}`
      }
    })
    if(response.status===200)
    {
      return response.data;
    }
    else{
      alert('타임어택 가게 불러오기 실패');
    }
  } catch (error) {
    alert('타임어택 가게 불러오기 실패');
  }
}

export async function getRecentVisitedStore()
{
  const accessToken=await loadCredential('access-token');
  try {
    const response = await api.get<RecentVisitedStoreResponse>(`/api/stores/recent`,{
      headers : 
      {
        Authorization : `Bearer ${accessToken}`
      }
    })
    if(response.status===200)
    {
      return response.data;
    }
    else{
      alert('최근 방문한 가게 불러오기 실패');
    }
  } catch (error) {
    alert('최근 방문한 가게 불러오기 실패');
  }
}

export async function getDiscountEventStore()
{
  const accessToken=await loadCredential('access-token');
  try {
    const response = await api.get<DiscountResponse>(`/api/stores/discount-event`,{
      headers : 
      {
        Authorization : `Bearer ${accessToken}`
      }
    })
    if(response.status===200)
    {
      return response.data;
    }
    else{
      alert('할인이벤트 가게 불러오기 실패');
    }
  } catch (error) {
    alert('할인이벤트 가게 불러오기 실패');
  }
}

export async function getNewStore()
{
  const accessToken=await loadCredential('access-token');
  try {
    const response = await api.get<NewStoreResponse>(`/api/stores/new`,{
      headers : 
      {
        Authorization : `Bearer ${accessToken}`
      }
    })
    if(response.status===200)
    {
      return response.data;
    }
    else{
      alert('새로운 가게 불러오기 실패');
    }
  } catch (error) {
    alert('새로운 가게 불러오기 실패');
  }
}


export async function getPriceRangeStore(minPrice : number, maxPrice: number)
{
  const accessToken=await loadCredential('access-token');
  try {
    const response = await api.get<PriceRangeStoreResponse>(`/api/stores?minPrice=${minPrice}&maxPrice=${maxPrice}`,{
      headers : 
      {
        Authorization : `Bearer ${accessToken}`
      }
    })
    if(response.status===200)
    {
      return response.data;
    }
    else{
      alert('가격대별 가게 불러오기 실패');
    }
  } catch (error) {
    alert('가격대별 가게 불러오기 실패');
  }
}


