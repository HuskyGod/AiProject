import RNFetchBlob from "rn-fetch-blob";
import { Channl } from "../model/Channl";
import { HomeInfo, Image } from "../model/HomeInfo";
import { JobList } from "../model/JobList";
import { FaceImageList, UploadPictureWIthFace } from "../model/UploadPictureWIthFace";
import { getData, postBlob, postData, postFromData } from "../utils/api";
import { Asset } from "react-native-image-picker";
import { ChannelPrice } from "../model/ChannelPrice";
import { ProjectDetail } from "../model/ProjectDetail";
// 每日签到
export const checkIn = () => {
  return postData('/huanlian/check_in/', {});
}
// 获取我的项目列表
export const HuanLianJobList = (option: { page_number: string, page_size: string, type: string, result: '1' | '2' | '0' }) => {
  const urlencoded = new FormData();
  urlencoded.append("page_number", `${option.page_number}`);
  urlencoded.append("page_size", `${option.page_size}`);
  urlencoded.append("type", `${option.type}`);
  urlencoded.append("result", `${option.result}`);
  return postFromData<{ list: JobList[], has_next: boolean }>('/huanlian/JobList/', urlencoded);
}

// 获取项目详情 https://api.jsxcloud.com/api/huanlian/JobDetail/
export const HuanLianJobDetail = (order_id: string) => {
  const formData = new FormData()
  formData.append('order_id', order_id)
  return postFromData<ProjectDetail>('/huanlian/JobDetail/', formData);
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
export const getVideoChannel = (option: { type: 1 | 2, template_id: number | string }) => {
  return getData<{ tongdao: Channl[] }>('/huanlian/get_ability_video_ronghe_price/', option);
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
// 上传视频
export const UpLoadVideo = (res: Asset) => {
  return postBlob<UploadPictureWIthFace>('/huanlian/UpLoadVideo/', [
    {
      name: 'video',
      filename: res.fileName,
      type: res.type,
      // Change BASE64 encoded data to a file path with prefix `RNFetchBlob-file://`.
      // Or simply wrap the file path with RNFetchBlob.wrap().
      data: RNFetchBlob.wrap(res.uri!)
    }
  ]);
}


// 视频通道价格
export const getAbilityVideoRonghePrice = (option: { tongdao: number | string, template_id: number | string }) => {
  const formData = new FormData()
  formData.append('tongdao', option.tongdao)
  formData.append('template_id', option.template_id);
  return postFromData<ChannelPrice>('/huanlian/get_ability_video_ronghe_price/', formData);
}

// 图片通道价格
export const getAbilityImageRonghePrice = (option: { tongdao: number | string, template_id: number | string }) => {
  const formData = new FormData()
  formData.append('tongdao', option.tongdao)
  formData.append('template_id', option.template_id);
  return postFromData<ChannelPrice>('/huanlian/get_ability_image_ronghe_price/', formData);
}

// 图片换脸开始
export const ImageRongHe = (option: { tongdao: number | string, template_id: number | string, target_id: number | string, face_match_list: { select_target_face_info: FaceImageList['face_rect'], select_muban_face_info: FaceImageList['face_rect'] } }) => {
  const formData = new FormData()
  formData.append('tongdao', option.tongdao)
  formData.append('template_id', option.template_id);
  formData.append('target_id', option.target_id);
  formData.append('face_match_list', JSON.stringify([option.face_match_list]));
  return postFromData<{ order_id: string }>('/huanlian/ImageRongHe/', formData);
}

// 视频换脸开始
export const VideoRongHe = (option: { ref_id?: number | string, tongdao: number | string, template_id: number | string, target_id: number | string, select_target_face_info: FaceImageList['face_rect'] }) => {
  const formData = new FormData()
  formData.append('tongdao', option.tongdao)
  formData.append('template_id', option.template_id);
  formData.append('target_id', option.target_id);
  if (option.ref_id) {
    formData.append('ref_id', option.ref_id);
  }
  formData.append('select_target_face_info', JSON.stringify(option.select_target_face_info));
  return postFromData<{ order_id: string }>('/huanlian/VideoRongHe/', formData);
}

// 获取变清晰渠道
// https://api.jsxcloud.com/api/huanlian/GetAbilityEnhancePrice/
export const GetAbilityEnhanceChannel = () => {
  return getData<{ tongdao: Channl[] }>('/huanlian/GetAbilityEnhancePrice/', {});
}

// 获取变清晰渠道对应的价格
// https://api.jsxcloud.com/api/huanlian/GetAbilityEnhancePrice/
export const GetAbilityEnhancePrice = (option: { tongdao: number }) => {
  const formData = new FormData()
  formData.append("tongdao", option.tongdao);
  return postFromData<ChannelPrice>('/huanlian/GetAbilityEnhancePrice/', formData);
}

// 变清晰
export const EnhanceImage = (option: { tongdao: number, templateId: number | string }) => {
  const formData = new FormData()
  formData.append("tongdao", option.tongdao);
  formData.append("template_id", option.templateId);
  return postFromData<{ order_id: string }>('/huanlian/EnhanceImage/', formData);
}

// 获取人类美颜渠道
// https://api.jsxcloud.com/api/huanlian/GetAbilityEnhancePrice/
export const GetAbilityBeautifulPriceChannel = () => {
  return getData<{ tongdao: Channl[] }>('/huanlian/GetAbilityBeautifulPrice/', {});
}

// 获取变人类美颜对应的价格
// https://api.jsxcloud.com/api/huanlian/GetAbilityEnhancePrice/
export const GetAbilityBeautifulPrice = (option: { tongdao: number }) => {
  const formData = new FormData()
  formData.append("tongdao", option.tongdao);
  return postFromData<ChannelPrice>('/huanlian/GetAbilityBeautifulPrice/', formData);
}

// 人类美颜
export const RenLianMeiYan = (option: { tongdao: number, templateId: number | string }) => {
  const formData = new FormData()
  formData.append("tongdao", option.tongdao);
  formData.append("template_id", option.templateId);
  return postFromData<{ order_id: string }>('/huanlian/RenLianMeiYan/', formData);
}

// 获取图片模板分类
export const getImageMubanCate = () => {
  return getData<{ cates: [number, string][] }>('/huanlian/get_image_muban_cate/', {});
}

// 获取图片模板列表 get_image_muban_list
export const getImageMubanList = (option: { page_number: number, page_size: number, cate: number | string}) => {
  const urlencoded = new FormData();
  urlencoded.append("page_number", `${option.page_number}`);
  urlencoded.append("page_size", `${option.page_size}`);
  urlencoded.append("cate", `${option.cate}`);
  return postFromData<{ list: Image[], has_next: boolean }>('/huanlian/get_image_muban_list/', urlencoded);
}

// 获取视频模板分类
export const getVideoMubanCate = () => {
  return getData<{ cates: [number, string][] }>('/huanlian/get_video_muban_cate/', {});
}

// 获取图片模板列表 get_video_muban_list
export const getVideoMubanList = (option: { page_number: number, page_size: number, cate: number | string}) => {
  const urlencoded = new FormData();
  urlencoded.append("page_number", `${option.page_number}`);
  urlencoded.append("page_size", `${option.page_size}`);
  urlencoded.append("cate", `${option.cate}`);
  return postFromData<{ list: Image[], has_next: boolean }>('/huanlian/get_video_muban_list/', urlencoded);
}