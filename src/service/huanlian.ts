import { Channl } from "../model/Channl";
import { HomeInfo } from "../model/HomeInfo";
import { JobList } from "../model/JobList";
import { UploadPictureWIthFace } from "../model/UploadPictureWIthFace";
import { getData, postData, postFromData } from "../utils/api";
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

// 获取图片渠道
export const getImageChannel = () => {
  return getData<{ tongdao: Channl[] }>('/huanlian/get_ability_image_ronghe_price/', {});
}
// 获取视频渠道
export const getVideoChannel = () => {
  return getData<{ tongdao: Channl[] }>('/huanlian/get_ability_video_ronghe_price/', {});
}

// 获取首页信息
export const getHomeInfo = () => {
  // https://api.jsxcloud.com/api/huanlian/index/
  return getData<HomeInfo>('/huanlian/index/', {});
}

// 上传图片
export const UpLoadImage = (formData: FormData) => {
  return postFromData<UploadPictureWIthFace>('/huanlian/UpLoadImage/', formData);
}