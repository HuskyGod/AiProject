import { ActionSheet } from "@ant-design/react-native"
import { Asset, launchCamera, launchImageLibrary } from "react-native-image-picker";
import { UpLoadImage, UpLoadMuBanImage, UpLoadVideo } from "../service/huanlian";
import RNFetchBlob from "rn-fetch-blob";
const options = {
  // mediaType: 'photo',        // 媒体类型：'photo' | 'video' | 'mixed'
  includeBase64: false,      // 是否返回 Base64 数据
  saveToPhotos: true,        // 拍照后是否保存到系统相册
  maxWidth: 2000,            // 输出图像的最大宽度
  maxHeight: 2000,            // 输出图像的最大高度
};
// 图片选择
export const showImagePicker: () => Promise<Asset> = () => {
  const BUTTONS = [
    '拍摄',
    '从相册选择',
    '取消',
  ]
  return new Promise((resolve, reject) => {
    ActionSheet.showActionSheetWithOptions(
    {
      options: BUTTONS,
      cancelButtonIndex: 2,
    },
    (buttonIndex: number) => {
      console.log(buttonIndex)
      if (buttonIndex === 0) {
        launchCamera({ ...options, mediaType: 'photo' }, (res) => {
          if (res.didCancel) return reject("拒绝了")
          console.log(res)
          if (res.assets?.length) {
            resolve(res.assets[0])
          }
        })
      }
      if (buttonIndex === 1) {
        launchImageLibrary({ ...options, mediaType: 'photo' }, (res) => {
          console.log(res);
          if (res.didCancel) return reject("拒绝了")
          if (res.assets?.length) {
            console.log(res)
            resolve(res.assets[0])
          }
        })
      }
    },
  )
  })
}

// 视频选择
export const showSelectVideo: () => Promise<Asset> = () => {
  return new Promise((resolve, reject) => {
    launchImageLibrary({ mediaType: 'video' }, (res) => {
      if (res.didCancel) return reject("拒绝了")
      if (res.assets?.length) {
        console.log(res)
        resolve(res.assets[0])
      }
    })
  })
}

// 上传图片模板 1：模板 2：人脸图
export const uploadImageWithTemplate = (type: 1 | 2, afterSelect?: (res: Asset) => void) => {
  return showImagePicker().then((res) => {
    const formdata = new FormData();
    console.log(res);
    formdata.append("img_type", `${type}`);
    afterSelect && afterSelect(res);
    formdata.append("image", { ...res, name: res.fileName, size: res.fileSize });
    return UpLoadImage(formdata);
  })
}

// 上传图片模板
export const uploadVideoWithTemplate = (afterSelect?: (res: Asset) => void) => {
  return showSelectVideo().then((res) => {
    afterSelect && afterSelect(res);
    return UpLoadVideo(res);
  })
}
