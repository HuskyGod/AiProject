import { View, Text } from 'react-native'
import React from 'react'
import { createStaticNavigation } from '@react-navigation/native';
import Home from '../screen/Home'
import MyCenter from '../screen/MyCenter'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TabView from './tabView';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Warp from './warp';
// import MyProject from './src/screen/MyProject'
// import CreateAi from './src/screen/CreateAi'
// import BecameVip from './src/screen/BecameVip'

// tab路由
const tabNavigator = createBottomTabNavigator({
  tabBar: (props) => <TabView {...props} />,
  screens: {
    Home: { screen: Warp(Home), options: { headerShown: false, title: 'Home' } },
    MyCenter: { screen: Warp(MyCenter), options: { headerShown: false, title: 'Profile' } },
  },
});

const RootStack = createNativeStackNavigator({
  initialRouteName: 'tab',
  screens: {
    tab: { screen: tabNavigator, options: { headerShown: false } },
  }
})

const Navigation = createStaticNavigation(RootStack);

const RouteView = () => {
  return (<Navigation />)
}

export default RouteView