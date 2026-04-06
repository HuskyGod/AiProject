import { Image, StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import { Flex } from '@ant-design/react-native'
import styles from './style'
import { i18n } from '../../utils/i18'

const Empty: FC<{ title?: string }> = ({ title}) => {
  return (
    <Flex direction='column' justify="center" align="center" style={styles.container}>
      <Image source={require('../../assets/common/empty.png')} style={styles.image} />
      <Text style={styles.text}>{title || i18n.t("common.empty")}</Text>
    </Flex>
  )
}

export default Empty