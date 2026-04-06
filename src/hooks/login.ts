import { useEffect, useState } from "react";
import DeviceInfo from "react-native-device-info";
import { getCurrencies, getLocales } from "react-native-localize";
import { login } from "../service/user";
import { setItem } from "../utils/storage";
import { User } from "../model/userInfo";
import initI18 from "../utils/i18";

export const useLoginHook = () => {
  const [deviceId, setDeviceId] = useState('');
  const [deviceName, setDeviceName] = useState('');
  const [userInfo, setUserInfo] = useState<User>({});
  const [loading, setLoading] = useState(true);

  const fetchDeviceId = async () => {
    try {
      setLoading(true);
      const id = await DeviceInfo.getUniqueId();
      const name = await DeviceInfo.getDeviceName();
      setDeviceId(id);
      setDeviceName(name)
      const languageTag = getLocales()[0].languageTag
      initI18(languageTag)
      login({ openid: id, deviceName: name }).then((data) => {
        // console.log('登录成功')
        // data.data.jwt_token
        setItem('token', data.data.jwt_token as string)
        setItem('languageTag', languageTag)
        setUserInfo(data.data)
        console.log('登录成功', data)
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

  return [userInfo, loading] as [User, boolean]
}