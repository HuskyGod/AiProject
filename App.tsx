import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { Button, Provider } from '@ant-design/react-native'
import currentTheme from './theme'
import Home from './src/screen/Home/Index'
import MyCenter from './src/screen/MyCenter'
import MyProject from './src/screen/MyProject'
import CreateAi from './src/screen/CreateAi'
import BecameVip from './src/screen/BecameVip'

const App = () => {

  return (
    <SafeAreaView style={[styles.container, { paddingTop: StatusBar.currentHeight, backgroundColor: currentTheme.fill_body }]}>
      <StatusBar translucent backgroundColor={'transparent'} />
      <Provider theme={currentTheme}>
        <BecameVip />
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