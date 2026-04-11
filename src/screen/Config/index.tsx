import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext } from 'react'
import styles from './style'
import { StackActions, useNavigation } from '@react-navigation/native'
import UserContext from '../../context/userInfo'
import { i18n } from '../../utils/i18'

const Config = () => {
  const navigator = useNavigation()
  const userInfo = useContext(UserContext)
  const list = [
    { title: i18n.t("setting.loginOut"), onClick: () => {
      userInfo.reset()
      navigator.dispatch(
        StackActions.replace('Login')
      );
      // navigator.replace('Login');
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
