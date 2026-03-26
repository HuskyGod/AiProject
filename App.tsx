import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Button } from '@ant-design/react-native'

const App = () => {
  return (
    <View>
      <Button type="primary" onPressOut={() => console.log('111')}>primary</Button>
    </View>
  )
}

export default App

const styles = StyleSheet.create({})