import { FlexStyle, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native'
import React, { FC, useEffect, useState } from 'react'
import { Flex, FlexProps } from '@ant-design/react-native'
import styles from './style'
export interface Tabs {
  tabs: { title: string, [key: string]: any }[],
  viewStyle?: FlexProps['style'],
  tabIndex?: number,
  onChange?: (index: number) => void
}
const TabView: FC<Tabs> = ({ tabs, viewStyle, tabIndex, onChange }) => {
  const [i, setIndex] = useState<number>(0);

  useEffect(() => {
    setIndex(tabIndex! || 0)
  }, [tabIndex])

  return (
    <Flex style={[styles.container, viewStyle]}>
      {tabs.map((item, index) => {
        return (
          <TouchableOpacity key={`${index}`} style={styles.tab} onPress={() => onChange && onChange(index)}>
            <Text style={[styles.tabText, i === index ? { color: '#FFF'  } : {} ]}>{item.title}</Text>
            <View style={[i === index ? styles.tabLine : { display: 'none' }]} /> 
          </TouchableOpacity>
        )
      })}
    </Flex>
  )
}

export default TabView