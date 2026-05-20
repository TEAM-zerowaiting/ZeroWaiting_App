import { loadCredential } from "../storages/auth";
import { api } from "./instance";

// 1:1 문의 요청
interface iqrPersonalDto{
  title : string,
  test : string
}

type iqrPersonalImg = File;

//개선사항 요청
interface IqrImproveDto{
  title : string,
  test : string
}

type IqrImprovelImg = File;

//이용약관 불러오기
interface tosDto {
  tosId : number,
  title : string,
  text : string,
  date : string
}

interface TosResponse {
  tosList : tosDto[],
  subTos : string
}

//개인정보 처리방침 불러오기
interface privacyPolicyDto {
  privacyPolicyid : number,
  title : string,
  text : string,
  date : string
}

interface PrivacyPolicyResponse {
  privacyPolicy : privacyPolicyDto[],
  subPrivacyPolicy : string
}

//위치정보 이용약관 불러오기
interface locationPolicyDto {
  locationPolicyId : number,
  title : string,
  text : string,
  date : string
}

interface LocationPolicyResponse {
  locationPolicy : locationPolicyDto,
  sublocationPolicy : string
}

export async function submitPersonalInquiry( img: iqrPersonalImg, data : iqrPersonalDto ){
    try {
        const accessToken=await loadCredential(`accessToken`);
        const formData = new FormData();
        const blobData = new Blob([JSON.stringify(data)],{
            type :  `application/json`
        });
        formData.append("inquiryImg",img);
        formData.append("inquiryDto",blobData);
    
        const response = await api.post(`/api/inquiry/personal`, formData,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===201)
        {
            return true;
        }
    } catch (error) {
        alert("1대1 문의실패" + error);
    }
}

export async function submitImproveInquiry( img : IqrImprovelImg, data : IqrImproveDto)
{
    try {
        const accessToken = await loadCredential(`accessToken`);
        const formData = new FormData();
        const blobData = new Blob([JSON.stringify(data)],{
            type : `application/json`
        });
        formData.append("inquiryImg",img);
        formData.append("inquiryDto",blobData);

        const response = await api.post(`/api/inquiry/personal`,formData,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===201)
        {
            return true;
        }

    } catch (error) {
        
        alert("개선 제안 실패" + error);
    }
}

export async function getTos() {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.get<TosResponse>('/api/tos',{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        })
        if(response.status===200)
        {
            return response.data;
        }
    } catch (error) {
        alert("이용약관 불러오기 실패" + error);  
    }
}

export async function getPrivacyPolicy() {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.get<PrivacyPolicyResponse>(`/api/policy/privacy`,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }       
        });
        if(response.status===200)
        {
            return response.data;
        }
    } catch (error) {
        alert("개인정보 처리방침 불러오기 실패" + error);
    }
}

export async function getLocationPolicy() {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.get<LocationPolicyResponse>('/api/policy/location',{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===200)
        {
            return response.data;
        }
    } catch (error) {
       alert("위치정보 이용약관 불러오기 실패" + error) 
    }
}