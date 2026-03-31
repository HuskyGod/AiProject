import { JobList } from "../model/JobList";
import { postData, postFromData } from "../utils/api";
// 每日签到
export const checkIn = () => {
  return postData('/huanlian/check_in/', {});
}
// 获取我的项目列表
export const HuanLianJobList = (option: { page_number: number, page_size: number, type: 1 | 2 | 0 }) => {
  return postData<{ list: JobList[], has_next: boolean }>('/huanlian/JobList/', option);
}

// 删除项目
export const deleteHuanLianJob = (order_id: string) => {
  const formData = new FormData()
  formData.append('order_id', order_id)
  return postFromData('/huanlian/delete_job/', formData);
}