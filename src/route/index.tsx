import { View, Text } from 'react-native'
import React from 'react'
import { createStaticNavigation } from '@react-navigation/native';
import Home from '../screen/Home'
import MyCenter from '../screen/MyCenter'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TabView from './tabView';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Warp from './warp';
import MyProject from '../screen/MyProject'
import currentTheme from '../../theme';
import MyHeader from './MyHeader';
import CreateAi from '../screen/CreateAi'
import BecameVip from '../screen/BecameVip'
import Login from '../screen/Login';
import PictureProcessing from '../screen/PictureProcessing';
import ProjectDetails from '../screen/ProjectDetails';
import TemplateList from '../screen/TemplateList';

// tab路由
const tabNavigator = createBottomTabNavigator({
  tabBar: (props) => <TabView {...props} />,
  screens: {
    Home: { screen: Warp(Home), options: { headerShown: false, title: 'Home' } },
    MyCenter: { screen: Warp(MyCenter), options: { headerShown: false, title: 'Profile' } },
  },
});

const RootStack = createNativeStackNavigator({
  // initialRouteName: 'Login',
  initialRouteName: 'tab',
  screenOptions: {
    // header?: (props: NativeStackHeaderProps) => React.ReactNode;
    header: MyHeader
  },
  screens: {
    tab: { screen: tabNavigator, options: { headerShown: false } },
    MyProject: { screen: Warp(MyProject, false), options: { title: '我的作品' } },
    CreateAi: { screen: Warp(CreateAi, false), options: { title: '' } },
    BecameVip: { screen: Warp(BecameVip, false), options: { title: '' } },
    Login: { screen: Warp(Login, false), options: { headerShown: false } },
    PictureProcessing: { screen: Warp(PictureProcessing, false), options: { title: '图片变清晰' }},
    ProjectDetails: { screen: Warp(ProjectDetails, false), options: { title: '项目详情' }},
    TemplateList: { screen: Warp(TemplateList, false), options: { title: '模板列表' }},
  }
})

const Navigation = createStaticNavigation(RootStack);

const RouteView = () => {
  return (
    <View style={{ height: '100%' }}>
      <Navigation />
    </View>
  )
}

export default RouteView