import { Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useMemo } from 'react'
import { NativeStackHeaderProps } from '@react-navigation/native-stack'
import { adaptWidth, StyleSheetCreate } from '../utils/responsive_utils'
import { Flex } from '@ant-design/react-native'
import currentTheme from '../../theme'

const MyHeader = (props: NativeStackHeaderProps) => {
  const { route, options, navigation } = props
  const onPress = () => {
    navigation.goBack()
  }

  const goBack = useMemo(() => {
    return navigation.canGoBack()
  }, [route])

  const transparent = !options.title;

  console.log('options', options)

  return (
    <View style={[styles.container, transparent ? styles.transparentContainer : {}, { backgroundColor: transparent ? "transparent" : currentTheme.fill_body, paddingTop: StatusBar.currentHeight}]}>
      <View style={[styles.textContainer]}>
        <Text style={styles.title}>{options.title}</Text>
      </View>
      {goBack && (<TouchableOpacity onPress={onPress} style={styles.backIcon} ><Image source={require('../assets/common/back.png')} style={{ width: '100%', height: '100%' }} /></TouchableOpacity>)}
      {options.rightIcon && <View style={styles.right} >{options.rightIcon}</View>}
    </View>
  )
}

export default MyHeader

const styles = StyleSheetCreate({
  backIcon: {
    position: 'absolute',
    left: 32,
    bottom: 10,
    width: 54,
    height: 54,
  },
  right: {
    position: 'absolute',
    right: 32,
    bottom: 10,
  },
  transparentContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },
  container: {
    paddingHorizontal: 32,
    position: 'relative',
    height: 130,
  },
  title: {
    fontWeight: '600',
    fontSize: 34,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  textContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
  }
})