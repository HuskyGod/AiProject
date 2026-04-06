import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Flex } from '@ant-design/react-native'
import styles from './style'
import CustomButton from '../../component/Button'
import DeviceInfo from 'react-native-device-info'
import { login } from '../../service/user'
import { i18n } from '../../utils/i18'

const Login = () => {
  const [deviceId, setDeviceId] = useState('');
  const [deviceName, setDeviceName] = useState('');
  const onPress = () => {
    login({ openid: deviceId, deviceName }).then((data) => {
      // console.log('登录成功')
      console.log('登录成功', data)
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
  }, []);

  return (
    <Flex direction='column' justify='center' align='center' style={styles.container}>
      <View style={{ width: '100%' }}><CustomButton title={i18n.t("login.login")} onPressOut={onPress} /></View>
      <Text style={styles.text}>{i18n.t("login.deiviceNo")}：{deviceId}</Text>
    </Flex>
  )
}

export default Login
