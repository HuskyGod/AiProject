import { View, Text } from 'react-native'
import React from 'react'
import { createStaticNavigation, NavigationContainer } from '@react-navigation/native';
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
import { i18n } from '../utils/i18';
import navigation from '../utils/navigation';
import Config from '../screen/Config';

// // tab路由
// const tabNavigator = createBottomTabNavigator({
//   tabBar: (props) => <TabView {...props} />,
//   screens: {
//     Home: { screen: Warp(Home), options: { headerShown: false, title: i18n.t("common.home") } },
//     MyCenter: { screen: Warp(MyCenter), options: { headerShown: false, title: i18n.t("common.myCenter") } },
//   },
// });

// const RootStack = createNativeStackNavigator({
//   // initialRouteName: 'Login',
//   initialRouteName: 'tab',
//   screenOptions: {
//     // header?: (props: NativeStackHeaderProps) => React.ReactNode;
//     header: MyHeader
//   },
//   screens: {
//     tab: { screen: tabNavigator, options: { headerShown: false } },
//     MyProject: { screen: Warp(MyProject, false), options: { title: i18n.t("common.myProject") } },
//     CreateAi: { screen: Warp(CreateAi, false), options: { title: '' } },
//     BecameVip: { screen: Warp(BecameVip, false), options: { title: '' } },
//     Login: { screen: Warp(Login, false), options: { headerShown: false } },
//     PictureProcessing: { screen: Warp(PictureProcessing, false), options: { title: i18n.t("common.myProject") }},
//     ProjectDetails: { screen: Warp(ProjectDetails, false), options: { title: i18n.t("common.projectDetail") }},
//     TemplateList: { screen: Warp(TemplateList, false), options: { title: i18n.t("common.templateList") }},
//   }
// })

// const Navigation = createStaticNavigation(RootStack);

const Tab = createBottomTabNavigator();
const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <TabView {...props} />}
    >
      <Tab.Screen options={{ headerShown: false, title: i18n.t("common.home") }} name="Home" component={Warp(Home, true)} />
      <Tab.Screen options={{ headerShown: false, title: i18n.t("common.myCenter") }} name="MyCenter" component={Warp(MyCenter, true)} />
    </Tab.Navigator>
  );
};

const Stack = createNativeStackNavigator();
const RouteView = () => {
  return (
    <View style={{ height: '100%' }}>
      {/* <Navigation /> */}
      <NavigationContainer ref={navigation}>
        <Stack.Navigator
          initialRouteName='tab'
          screenOptions={{
            header: MyHeader,
          }}
        >
          <Stack.Screen
            name="tab"
            component={BottomTabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Login"
            component={Warp(Login, false)}
            options={{ title: i18n.t("common.login") }}
          />
          <Stack.Screen
            name="MyProject"
            component={Warp(MyProject, false)}
            options={{ title: i18n.t("common.myProject") }}
          />
          <Stack.Screen
            name="ProjectDetails"
            component={Warp(ProjectDetails, false)}
            options={{ title: i18n.t("common.projectDetail") }}
          />
          <Stack.Screen
            name="TemplateList"
            component={Warp(TemplateList, false)}
            options={{ title: i18n.t("common.templateList") }}
          />
          <Stack.Screen
            name="PictureProcessing"
            component={Warp(PictureProcessing, false)}
            options={{ title: '' }}
          />
          <Stack.Screen
            name="CreateAi"
            component={Warp(CreateAi, false)}
            options={{ title: '' }}
          />
          <Stack.Screen
            name="BecameVip"
            component={Warp(BecameVip, false)}
            options={{ title: '' }}
          />
          <Stack.Screen
            name="Config"
            component={Warp(Config, false)}
            options={{ title: i18n.t('common.config') }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  )
}

export default RouteView