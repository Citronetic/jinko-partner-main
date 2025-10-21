import { get, post,  del } from '@/api/request.ts';
import {list} from "postcss";
import CitationUrlsTable from "@/components/CitationUrlsTable.tsx";

// 请求参数类型
export interface CreateAiParseParams {
    raw_llm_answer: string;
    referen_ces: Record<string, any>;
    content: string;
    category: string;
    company: string;
    result: string;
}

export interface UpdateAiParseParams {
    raw_llm_answer: string;
    result: string;
}

// 返回类型
export interface ApiResponse<T> {
    code: number;
    message: string;
    data: T;
}


//查询visibilityMetrics
export const getUser = <T = any>(username: string, password: string) =>
    post<ApiResponse<T>>(`/ai_parse/getUser`, { username, password });



// 创建记录
export const createAiParse = (data: CreateAiParseParams) =>
    post<string>('/ai_parse/', data);

// 根据 id 获取记录
export const getAiParse = <T = any> (id: number) =>
    get<ApiResponse<T>>(`/ai_parse/${id}`);

//查询IntentsTable
export const getIntentsTable = <T = any> (time: number) =>
    get<ApiResponse<T>>(`/ai_parse/IntentsTable/${time}`);


//查询visibilityMetrics
export const getVisibilityMetrics = <T = any> (type: number) =>
    get<ApiResponse<T>>(`/ai_parse/visibilityMetrics/${type}`);



//查询overallMetrics
export const getOverallMetrics = <T = any> (time: number) =>
    get<ApiResponse<T>>(`/ai_parse/overallMetrics/${time}`);



//查询BreakdownData
export const getBreakdownData = <T = any> (type: number) =>
    get<ApiResponse<T>>(`/ai_parse/breakdownData/${type}`);


//查询TrafficBreakdownData
export const getTrafficBreakdownData = <T = any> (type: number) =>
    get<ApiResponse<T>>(`/ai_parse/trafficBreakdownData/${type}`);

//查询TrafficOverallData
export const getTrafficOverallData = <T = any> (type: number) =>
    get<ApiResponse<T>>(`/ai_parse/trafficOverallData/${type}`);

//查询RevenueChart
export const getRevenueChart = <T = any> (type: number) =>
    get<ApiResponse<T>>(`/ai_parse/revenueChart/${type}`);

//查询overallData
export const getOverallData = <T = any> (type: number) =>
    get<ApiResponse<T>>(`/ai_parse/overallData/${type}`);

//查询Data
export const getData = <T = any> (time: number) =>
    get<ApiResponse<T>>(`/ai_parse/data/${time}`);


//查询IntentTypes
export const getIntentTypes = <T = any> (type: number) =>
    get<ApiResponse<T>>(`/ai_parse/IntentTypes/${type}`);


//查询SourcesChart
export const getSourcesChart = <T = any> (type: number) =>
    get<ApiResponse<T>>(`/ai_parse/sourcesChart/${type}`);

//查询Competitors
export const getCitation = <T = any> () =>
    get<ApiResponse<T>>(`/ai_parse/citation`);


//查询Competitors
export const getCompetitors = <T = any> (time: number) =>
    get<ApiResponse<T>>(`/ai_parse/Competitors/${time}`);


//查询所有
export const getAiParseList = <T = any> (time: number) =>
    get<ApiResponse<T>>(`/ai_parse/list/${time}`);



export const getMissedOpportunitiesTable = <T = any> (time: number) =>
    get<ApiResponse<T>>(`/ai_parse/MissedOpportunitiesTable/${time}`);


export const getCitationUrlsTable = <T = any> (time: number) =>
    get<ApiResponse<T>>(`/ai_parse/CitationUrlsTable/${time}`);



// 更新记录
export const updateAiParse= <T = any>  (id: number, data: UpdateAiParseParams) =>
    post<ApiResponse<T>>(`/ai_parse/${id}`, data);

// 删除记录
export const deleteAiParse = (id: number) =>
    del<{ message: string }>(`/ai_parse/${id}`);
