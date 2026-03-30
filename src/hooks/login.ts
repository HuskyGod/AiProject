import { useEffect, useState } from "react";
import DeviceInfo from "react-native-device-info";
import { login } from "../service/user";
import { setItem } from "../utils/storage";
import { User } from "../model/userInfo";

export const useLoginHook = () => {
  const [deviceId, setDeviceId] = useState('');
  const [deviceName, setDeviceName] = useState('');
  const [userInfo, setUserInfo] = useState<User>({});

  const fetchDeviceId = async () => {
      try {
        const id = await DeviceInfo.getUniqueId();
        const name = await DeviceInfo.getDeviceName();
        setDeviceId(id);
        setDeviceName(name)
        login({ openid: id, deviceName: name }).then((data) => {
          // console.log('登录成功')
          // data.data.jwt_token
          setItem('token', data.data.jwt_token as string)
          setUserInfo(data.data)
          console.log('登录成功', data)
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

    return userInfo
}