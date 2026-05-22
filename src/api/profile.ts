import { apiClient } from './client';
import { announcement, announcementDetail, profile } from '../type/profileType';


// 본 파일은 백엔드 문서에서 앱-[프로필] 나의 프로필 불러오기 ~ 공지사항 상세보기 구현하였습니다.

// 나의 프로필 불러오기
export async function getProfile(): Promise<profile>{
    const { data } = await apiClient.get<profile>(
        '/api/profile',
    );
    return data;
}

// 닉네임 변경하기
export async function changeNickname(nickname: string): Promise<void>{
    const { data } = await apiClient.patch<void>(
        '/api/profile/nickname',
        { nickname: nickname },
    );
    return data;
}

// 공지사항 불러오기
export async function getAnnouncement(): Promise<announcement[]>{
    const { data } = await apiClient.get<announcement[]>(
        '/api/announcement',
    );
    return data;
}

// 공지사항 상세보기
export async function getAnnouncementDetail(announcementId: number): Promise<announcementDetail>{
    const { data } = await apiClient.get<announcementDetail>(
        `/api/profile/announcement/${announcementId}`,
    );
    return data;
}