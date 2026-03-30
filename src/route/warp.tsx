import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import currentTheme from '../../theme'
import { Flex } from '@ant-design/react-native'

const Warp = (Component: () => React.ReactNode, needPaddingTop = true) => {
  return () => (
    <Flex direction='column' style={{ height: '100%' }}>
      {/* 弄个高度占空间 */}
      <View style={{ width: '100%', backgroundColor: currentTheme.fill_body, height: needPaddingTop ? StatusBar.currentHeight : 0 }} />
      <ScrollView style={{ width: '100%', flex: 1, backgroundColor: currentTheme.fill_body, overflow: 'hidden' }}>
        <Component />
        {/* <View style={{ height: '100%', backgroundColor: 'red' }}>
          <Text>1</Text>
        </View> */}
      </ScrollView>
    </Flex>
  )
}

export default Warp

const styles = StyleSheet.create({})