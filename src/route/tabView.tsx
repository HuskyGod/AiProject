import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { useLinkBuilder, useTheme } from '@react-navigation/native';
import { StyleSheetCreate } from '../utils/responsive_utils';
import currentTheme from '../../theme';
import { Flex } from '@ant-design/react-native';

const TabView: FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const icon = {
    Home: { icon: require('../assets/tab/home.png'), select: require('../assets/tab/active_home.png') },
    MyCenter: { icon: require('../assets/tab/user.png'), select: require('../assets/tab/active_user.png') },
  }
  // const isFocused = state.index === index;

  return (
    <View style={{ flexDirection: 'row', backgroundColor: 'rgba(0, 0, 0, 1)', borderTopColor: 'rgba(255, 255, 255, 0.20)', borderTopWidth: 1 }}>
      {
        state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          console.log('route.name', route.name, icon[route.name as keyof typeof icon]);
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          }
          return (
            <TouchableOpacity key={index} style={styles.touchBox} onPress={onPress}>
              <Flex justify='center' align='center' direction='column' style={{ height: '100%' }}>
                <Image source={icon[route.name as keyof typeof icon][`${isFocused ? 'select' : 'icon'}`]} style={styles.icon} />
                <Text style={[styles.text, { color: isFocused ? currentTheme.tab.activeTintColor : currentTheme.tab.inactiveTintColor }]}>
                  {options.title}
                </Text>
              </Flex>
            </TouchableOpacity>
          )
        })
      }
    </View>
  );
}

export default TabView

const styles = StyleSheetCreate({
  touchBox: {
    height: 130,
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 1)'
  },
  text: {
    fontSize: 20,
  },
  icon: {
    width: 50,
    height: 50,
    marginBottom: 8
  }
})