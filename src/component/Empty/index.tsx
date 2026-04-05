import { Image, StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import { Flex } from '@ant-design/react-native'
import styles from './style'

const Empty: FC<{ title?: string }> = ({ title}) => {
  return (
    <Flex direction='column' justify="center" align="center" style={styles.container}>
      <Image source={require('../../assets/common/empty.png')} style={styles.image} />
      <Text style={styles.text}>{title || '暂无数据'}</Text>
    </Flex>
  )
}

export default Empty