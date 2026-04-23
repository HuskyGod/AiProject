import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { ActivityIndicator, ButtonProps, Flex, Toast } from '@ant-design/react-native'
import styles from './style'
import { adaptWidth } from '../../utils/responsive_utils'
import currentTheme from '../../../theme'

interface Props extends ButtonProps {
  disable?: boolean
  loading?: boolean
  title?: string,
  size?: "small" | "large",
  errorMeesage?: string
}
const CustomButton: FC<Props> = (props) => {
  const height = props.size === "small" ? 70 : 100
  const size = props.size === "small" ? 24 : 26
  const borderRadius = props.size === "small" ? 50 : 50
  // 按钮
  const onPress: ButtonProps['onPressOut'] = (...arge) => {
    if (props.disable) {
      if (props.errorMeesage) {
        Toast.show(props.errorMeesage)
      }
      return false
    };
    if (props.loading) return false;
    props.onPressOut && props.onPressOut(...arge);
  }

  const WarpBox: FC<{ children: React.ReactNode }> = ({ children }) => {
    if (props.disable) {
      return <View style={[styles.buttonBox, { backgroundColor: "#3D3D4F", height: adaptWidth(height), borderRadius: adaptWidth(borderRadius) }]}>{children}</View>
    }
    return (
      <LinearGradient
        colors={currentTheme.buttonColor}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.buttonBox, { height: adaptWidth(height), borderRadius: adaptWidth(borderRadius) }]}
      >
        {children}
      </LinearGradient>
    )
  }

  return (
    <TouchableOpacity onPressOut={onPress}>
      <WarpBox>
        <Flex>
          {props.loading && <View style={styles.buttonIcon}><ActivityIndicator color={"#fff"} size="small" /></View>}
          <Text style={[styles.title, { fontSize: adaptWidth(size) }]}>{props.title}</Text>
        </Flex>
      </WarpBox>
    </TouchableOpacity>
  )
}

export default CustomButton
