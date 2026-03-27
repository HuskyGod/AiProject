import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { Button, Provider } from '@ant-design/react-native'
import currentTheme from './theme'
import Home from './src/screen/Home/Index'

const App = () => {

  return (
    <SafeAreaView style={[styles.container, { paddingTop: StatusBar.currentHeight, backgroundColor: currentTheme.fill_body }]}>
      <StatusBar translucent backgroundColor={'transparent'} />
      <Provider theme={currentTheme}>
        <Home />
      </Provider>
      {/* <Button type="primary" onPressOut={() => console.log('111')}>primary</Button> */}
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
})