import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Flex } from '@ant-design/react-native'
import styles from './style'

const Empty = () => {
  return (
    <Flex direction='column' justify="center" align="center" style={styles.container}>
      <Image source={require('../../assets/common/empty.png')} style={styles.image} />
      <Text style={styles.text}>暂无数据</Text>
    </Flex>
  )
}

export default Empty