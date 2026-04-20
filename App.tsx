import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { Button, Provider } from '@ant-design/react-native'
import currentTheme from './theme'
import RouteView from './src/route'
import { useUserInfoHook } from './src/hooks/login'
import UserContext from './src/context/userInfo'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {
  const { userInfo, loading, reset, reload } = useUserInfoHook()

  return (
    <UserContext.Provider value={{ ...userInfo, reset, reload }}>
      <SafeAreaView style={[styles.container, { backgroundColor: currentTheme.fill_body }]}>
        {/* <StatusBar translucent backgroundColor={'transparent'} /> */}
        <Provider theme={currentTheme}>
          <View style={{ height: '100%' }}>
            {loading ? null : <RouteView />}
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