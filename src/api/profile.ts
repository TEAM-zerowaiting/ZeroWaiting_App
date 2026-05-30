import { apiClient, extractErrorMessage } from './client';
import {
  announcement,
  announcementDetail,
  profile,
} from '../type/profileType';

// --- 프로필 · 공지 (feat/apiJaemin) ---

export async function getProfile(): Promise<profile> {
  const { data } = await apiClient.get<profile>('/api/profile');
  return data;
}

export async function changeNickname(nickname: string): Promise<void> {
  const { data } = await apiClient.patch<void>('/api/profile/nickname', {
    nickname,
  });
  return data;
}

export async function getAnnouncement(): Promise<announcement[]> {
  const { data } = await apiClient.get<announcement[]>('/api/announcement');
  return data;
}

export async function getAnnouncementDetail(
  announcementId: number,
): Promise<announcementDetail> {
  const { data } = await apiClient.get<announcementDetail>(
    `/api/profile/announcement/${announcementId}`,
  );
  return data;
}

// --- 문의 · 약관 (develope) ---

interface IqrPersonalDto {
  title: string;
  test: string;
}

type IqrPersonalImg = File;

interface IqrImproveDto {
  title: string;
  test: string;
}

type IqrImproveImg = File;

interface TosDto {
  tosId: number;
  title: string;
  text: string;
  date: string;
}

interface TosResponse {
  tosList: TosDto[];
  subTos: string;
}

interface PrivacyPolicyDto {
  privacyPolicyid: number;
  title: string;
  text: string;
  date: string;
}

interface PrivacyPolicyResponse {
  privacyPolicy: PrivacyPolicyDto[];
  subPrivacyPolicy: string;
}

interface LocationPolicyDto {
  locationPolicyId: number;
  title: string;
  text: string;
  date: string;
}

interface LocationPolicyResponse {
  locationPolicy: LocationPolicyDto;
  sublocationPolicy: string;
}

const multipartHeaders = {
  'Content-Type': 'multipart/form-data',
};

function buildInquiryFormData(
  img: IqrPersonalImg | IqrImproveImg,
  data: IqrPersonalDto | IqrImproveDto,
): FormData {
  const formData = new FormData();
  const blobData = new Blob([JSON.stringify(data)], {
    type: 'application/json',
  });
  formData.append('inquiryImg', img);
  formData.append('inquiryDto', blobData);
  return formData;
}

export async function submitPersonalInquiry(
  img: IqrPersonalImg,
  data: IqrPersonalDto,
): Promise<boolean | undefined> {
  try {
    const response = await apiClient.post(
      '/api/inquiry/personal',
      buildInquiryFormData(img, data),
      { headers: multipartHeaders },
    );
    return response.status === 201;
  } catch (error) {
    alert('1대1 문의실패' + extractErrorMessage(error));
  }
}

export async function submitImproveInquiry(
  img: IqrImproveImg,
  data: IqrImproveDto,
): Promise<boolean | undefined> {
  try {
    const response = await apiClient.post(
      '/api/inquiry/personal',
      buildInquiryFormData(img, data),
      { headers: multipartHeaders },
    );
    return response.status === 201;
  } catch (error) {
    alert('개선 제안 실패' + extractErrorMessage(error));
  }
}

export async function getTos(): Promise<TosResponse | undefined> {
  try {
    const response = await apiClient.get<TosResponse>('/api/tos');
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    alert('이용약관 불러오기 실패' + extractErrorMessage(error));
  }
}

export async function getPrivacyPolicy(): Promise<
  PrivacyPolicyResponse | undefined
> {
  try {
    const response = await apiClient.get<PrivacyPolicyResponse>(
      '/api/policy/privacy',
    );
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    alert('개인정보 처리방침 불러오기 실패' + extractErrorMessage(error));
  }
}

export async function getLocationPolicy(): Promise<
  LocationPolicyResponse | undefined
> {
  try {
    const response = await apiClient.get<LocationPolicyResponse>(
      '/api/policy/location',
    );
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    alert('위치정보 이용약관 불러오기 실패' + extractErrorMessage(error));
  }
}
