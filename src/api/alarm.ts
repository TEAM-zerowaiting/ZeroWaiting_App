import { loadCredential } from "../storages/auth"
import { api } from "./instance"

//알림 불러오기
interface alarmDto {
    alarmId : number,
    title : string,
    date : string
  }
  
interface AlarmResponse {
    alarms : alarmDto[]
  }
  
//알림 상세보기
interface detatilAlarmDto extends alarmDto{
    text : string,
    imgName : string,
    imgPath : string
  }
  
interface DetailAlarmResponse {
    alarms : detatilAlarmDto[]
  }
  
export async function getAlarm() {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.get<AlarmResponse>(`/api/alarms`,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===200)
        {
            return response.data;
        }
    } catch (error) {
        alert("알림 불러오기 실패" + error);
    }
}

export async function getDetailAlarm(id : number) {
    try {
        const accessToken = await loadCredential(`accessToken`);
        const response = await api.get<DetailAlarmResponse>(`/api/alarm/${id}`,{
            headers : {
                Authorization : `Bearer ${accessToken}`
            }
        });
        if(response.status===200)
        {
            return response.data
        }
    } catch (error) {
        alert("알람 상세 불러오기 실패" + error);
    }
}