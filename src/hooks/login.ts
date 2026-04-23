import { useEffect, useState } from "react";
import DeviceInfo from "react-native-device-info";
import { getCurrencies, getLocales } from "react-native-localize";
import { loginOrGetUseInfo } from "../service/user";
import { getItem, removeItem, setItem } from "../utils/storage";
import { User } from "../model/userInfo";
import initI18, { i18n } from "../utils/i18";
import { Toast } from "@ant-design/react-native";

export const useUserInfoHook = () => {
  const [deviceId, setDeviceId] = useState('');
  const [deviceName, setDeviceName] = useState('');
  const [userInfo, setUserInfo] = useState<User>({});
  const [loading, setLoading] = useState(true);

  const init = async () => {
    try {
      const id = await DeviceInfo.getUniqueId();
      const name = await DeviceInfo.getDeviceName();
      setDeviceId(id);
      setDeviceName(name)
      const languageTag = getLocales()[0].languageTag
      initI18(languageTag)
      setItem('languageTag', languageTag)
      setLoading(false);
      // const token = await getItem('token')
      // if (!token) {
      //   setLoading(false);
      //   return false;
      // }
      getUserInfo(id, name)
    } catch (error) {
      console.error('获取设备ID失败:', error);
      setTimeout(() => {
        init()
      }, 1000);
    }
  };

  const getUserInfo = async (id?: string, name?: string) => {
    const loading = Toast.loading({ content: i18n.t("toast.loadingUserInfo"), duration: 0 })
    loginOrGetUseInfo({ openid: id || deviceId, deviceName: name || deviceName }).then((data) => {
      Toast.remove(loading);
      // console.log('登录成功')
      // data.data.jwt_token
      setItem('token', data.data.jwt_token as string)
      setUserInfo(data.data)
      console.log('获取数据成功', data)
      setLoading(false);
    })
  }
  
  useEffect(() => {
    init();
  }, []);

  const reset = () => {
    setUserInfo({});
    removeItem("token");
  }

  const reload = () => {
    getUserInfo();
  }

  return { userInfo, loading, reload, reset }
}