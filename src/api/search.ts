import { store } from "../type/searchType";
import { apiClient } from "./client";

interface searchParams{
    searchWord: string | null;
    headCount: number | null;
    date: string | null;
    time: string | null;
    mainCategory: string | null;
    subCategory: string | null;
    nearby: boolean | null;
    longitude: number | null;
    latitude: number | null;
    minPrice: number | null;
    maxPrice: number | null;
    event: boolean | null;
    region: string | null;
    classification: string | null;
    tableType: string[] | null;
    amenities: string[] | null;
    keyword: string | null;
}

// 본 파일은 백엔드 문서에서 앱-[검색] 구현한 것입니다. (2개 전부 가능)

export async function getSearchCondition(params: searchParams): Promise<store[]>{
    const { data } = await apiClient.request<store[]>(
        {
            method: 'GET',
            url: `/api/stores/search`,
            data: params,
        }
    );
    return data;
}

export async function getSearchConditionMore(prev: number | null, params: searchParams): Promise<store[]>{
    const { data } = await apiClient.request<store[]>(
        {
            method: 'GET',
            url: `/api/stores/search`,
            data: params,
            params: {
                prev,
            },
        }
    );
    return data;
}
