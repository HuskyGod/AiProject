import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext } from 'react'
import styles from './style'
import { useNavigation } from '@react-navigation/native'
import UserContext from '../../context/userInfo'

const Config = () => {
  const navigator = useNavigation()
  const userInfo = useContext(UserContext)
  const list = [
    { title: '推出登录', onClick: () => {
      userInfo.reset()
      console.log('1111');
      navigator.navigate('Login');
    } }
  ]
  return (
    <View style={styles.container}>
      <FlatList
        data={list}
        renderItem={({ item }) => <TouchableOpacity style={styles.itemBox} onPress={item.onClick}><Text style={styles.itemText}>{item.title}</Text></TouchableOpacity>}
      />
    </View>
  )
}

export default Config
