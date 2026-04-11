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

  const fetchDeviceId = async (load = true) => {
    try {
      const id = await DeviceInfo.getUniqueId();
      const name = await DeviceInfo.getDeviceName();
      setDeviceId(id);
      setDeviceName(name)
      const languageTag = getLocales()[0].languageTag
      initI18(languageTag)
      setItem('languageTag', languageTag)
      // const token = await getItem('token')
      // if (!token) {
      //   setLoading(false);
      //   return false;
      // }
      Toast.loading(i18n.t("toast.loadingUserInfo"))
      loginOrGetUseInfo({ openid: id, deviceName: name }).then((data) => {
        Toast.removeAll();
        // console.log('登录成功')
        // data.data.jwt_token
        setItem('token', data.data.jwt_token as string)
        setUserInfo(data.data)
        console.log('获取数据成功', data)
        setLoading(false);
      })
    } catch (error) {
      console.error('获取设备ID失败:', error);
      setTimeout(() => {
        fetchDeviceId()
      }, 1000);
    }
  };
  
  useEffect(() => {
    fetchDeviceId();
  }, []);

  const reset = () => {
    setUserInfo({});
    removeItem("token");
  }

  const reload = () => {
    fetchDeviceId();
  }

  return { userInfo, loading, reload, reset }
}