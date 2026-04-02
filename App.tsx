import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { Button, Provider } from '@ant-design/react-native'
import currentTheme from './theme'
import RouteView from './src/route'
import { useLoginHook } from './src/hooks/login'
import UserContext from './src/context/userInfo'

const App = () => {
  const [userInfo, loading] = useLoginHook()

  return (
    <UserContext.Provider value={userInfo}>
      <SafeAreaView style={[styles.container, { backgroundColor: currentTheme.fill_body }]}>
        <StatusBar translucent backgroundColor={'transparent'} />
        <Provider theme={currentTheme}>
          <View style={{ height: '100%' }}>
            {!loading ? <RouteView /> : null}
          </View>
        </Provider>
      </SafeAreaView>
    </UserContext.Provider>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    height: '100%'
  }
})