import { StyleSheet, Text, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { Flex } from '@ant-design/react-native'
import styles from './style'
import CustomButton from '../../component/Button'
import DeviceInfo from 'react-native-device-info'
import { i18n } from '../../utils/i18'
import { loginOrGetUseInfo } from '../../service/user'
import { setItem } from '../../utils/storage'
import UserContext from '../../context/userInfo'
import { useNavigation } from '@react-navigation/native'

const Login = () => {
  const navigator = useNavigation();
  const [deviceId, setDeviceId] = useState('');
  const [deviceName, setDeviceName] = useState('');
  const { reload } = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const onPress = () => {
    setLoading(true);
    loginOrGetUseInfo({ openid: deviceId, deviceName }).then((data) => {
      // console.log('登录成功')
      console.log('登录成功', data)
      setItem('token', data.data.jwt_token as string)
      reload()
      navigator.goBack();
    }).finally(() => {
      setLoading(false);
    })
  }

  const fetchDeviceId = async () => {
    try {
      const id = await DeviceInfo.getUniqueId();
      const name = await DeviceInfo.getDeviceName();
      setDeviceId(id);
      setDeviceName(name)
    } catch (error) {
      console.error('获取设备ID失败:', error);
      setTimeout(() => {
        fetchDeviceId()
      }, 1000);
    }
  };

  useEffect(() => {
    fetchDeviceId();
    console.log('login view')
  }, []);

  return (
    <Flex direction='column' justify='center' align='center' style={styles.container}>
      <View style={{ width: '100%' }}><CustomButton loading={loading} title={i18n.t("login.login")} onPressOut={onPress} /></View>
      <Text style={styles.text}>{i18n.t("login.deiviceNo")}：{deviceId}</Text>
    </Flex>
  )
}

export default Login
