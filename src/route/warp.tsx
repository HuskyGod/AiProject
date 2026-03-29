import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { FC } from 'react'
import currentTheme from '../../theme'

const Warp = (Component: () => React.ReactNode, needPaddingTop = true) => {
  return () => (
    <ScrollView style={{ height: '100%', backgroundColor: currentTheme.fill_body, paddingTop: needPaddingTop ? StatusBar.currentHeight : 0 }}>
      <Component />
    </ScrollView>
  )
}

export default Warp

const styles = StyleSheet.create({})