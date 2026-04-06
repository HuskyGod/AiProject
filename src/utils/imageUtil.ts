import { ActionSheet, Toast } from "@ant-design/react-native"
import RNFS from 'react-native-fs';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import { Asset, launchCamera, launchImageLibrary } from "react-native-image-picker";
import { UpLoadImage, UpLoadVideo } from "../service/huanlian";
import { CameraRoll } from "@react-native-camera-roll/camera-roll";
import { i18n } from "./i18";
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
    i18n.t("common.camera"),
    i18n.t("common.fromTheAlbum"),
    i18n.t("common.close"),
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

// 检查是否
export const requestStoragePermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: i18n.t("toast.storagePermission"),
          message: i18n.t("toast.storagePermissionDesc"),
          buttonNeutral: i18n.t("toast.buttonNeutral"),
          buttonNegative: i18n.t("toast.cancel"),
          buttonPositive: i18n.t("toast.confirm"),
        }
      );
      console.log(granted, PermissionsAndroid.RESULTS.GRANTED)
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  }
  return true;
};

// 保存图片
export async function saveImageToAlbum(url: string, fileName: string) {
  console.log(url, fileName)
  const permission = await requestStoragePermission()
  // if (!permission) {
  //   Alert.alert('权限被拒绝', '请在设置中开启存储权限');
  //   return false;
  // }
  try {
    const timestamp = new Date().getTime();
    const random = String((Math.random() * 1000000) | 0);
    const dirs = Platform.OS === 'ios' ? RNFS.LibraryDirectoryPath : RNFS.ExternalDirectoryPath;
    const downloadDest = `${dirs}/${timestamp + random}.jpg`;

    const options = {
      fromUrl: url,
      toFile: downloadDest,
      background: true,
    };

    const ret = RNFS.downloadFile(options);
    const loading = Toast.loading(i18n.t("toast.saveImageing"))
    ret.promise.then((res) => {
      if (res && res.statusCode === 200) {
        console.log('res', res, downloadDest);
        const promise = CameraRoll.save(`file://${downloadDest}`);
        promise.then((result) => {
          Toast.removeAll()
          console.log(result);
          setTimeout(() => Toast.show(i18n.t("toast.saveImageSuccess")), 500);
          // Alert.alert('成功', '图片已保存至相册');
        }).catch((error) => {
          console.log(error)
          Toast.removeAll()
          // Alert.alert('失败', '保存失败');
          setTimeout(() => Toast.fail(i18n.t("toast.saveFail")), 500);
        });
      }
    }).catch((err) => {
      console.log(err);
      Toast.removeAll()
      setTimeout(() => Toast.fail(i18n.t("toast.downloadImageError")), 500);
    });
  } catch (error) {
    Toast.fail(i18n.t("toast.saveImageError"))
    // Alert.alert('错误', '保存图片时发生错误');
  }
}