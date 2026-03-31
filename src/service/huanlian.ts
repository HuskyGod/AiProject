import { JobList } from "../model/JobList";
import { postData } from "../utils/api";
// 每日签到
export const checkIn = () => {
  return postData('/huanlian/check_in/', {});
}
// 获取我的项目列表
export const HuanLianJobList = (option: { page_number: number, page_size: number, type: 1 | 2 | 0 }) => {
  return postData<{ list: JobList[], has_next: boolean }>('/huanlian/JobList/', option);
}