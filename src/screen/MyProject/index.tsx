import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC, useMemo } from 'react'
import { Flex, Tabs } from '@ant-design/react-native'
import style from './style'
import LinearGradient from 'react-native-linear-gradient'
import { adaptWidth } from '../../utils/responsive_utils'
import Empty from '../../component/Empty'
import CustomButton from '../../component/Button'

const Project: FC<{ type: 1 | 2 | 3 }> = ({ type }) => {
  const textList = useMemo(() => { 
    if (type === 1) {
      return [
        { text: '状态: 失败' },
        { text: '类型：视频换脸' },
        { text: '消耗积分：0' },
        { text: '任务时间：03.23 19:20' },
        { text: '视频包含敏感内容(恐怖-Burka)' },
      ]
    }
    if (type === 3) {
      return [
        { text: '消耗积分：xx' },
        { text: '任务时间：03.23 19:20' },
      ]
    }
    return []
  }, [type]);

  const failBox = (
    <Flex justify='center' align='center' style={style.failBox}>
      <Image source={require('../../assets/project/fail.png')} style={style.failImage} />
    </Flex>
  )

  const processingBox = (
    <Flex direction='column' justify='center' align='center' style={style.processingBox}>
      <Image source={require('../../assets/project/processing.png')} style={style.processingImage} />
      <Text style={style.processingText}>处理中...</Text>
    </Flex>
  )

  return (
    <View style={style.container}>
      <Flex style={style.configBox}>
        {type === 3 && (
          <TouchableOpacity style={style.configItem}>
            <Image source={require('../../assets/project/play.png')} style={style.configImage} />
          </TouchableOpacity>
        )}
        <View style={style.configItem}>
          <Image source={require('../../assets/project/delete.png')} style={style.configImage} />
        </View>
      </Flex>
      {type === 1 && failBox}
      {type !== 1 && (
        <View style={{ backgroundColor: 'red', width: '100%', height: '100%' }}>
        </View>
      )}
      {type === 2 && (processingBox)}
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[style.blackBox, type === 1 ? { height: '100%' } : {}]}
        colors={["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 1)"]}
      />
      <View style={style.projectBox}>
        {
          textList.map((info, index) => (
            <View key={`${index}`} style={{ marginBottom: adaptWidth(20) }}>
              <Text style={style.infoText}>{info.text}</Text>
            </View>
          ))
        }
      </View>
    </View>
  )
}

const MyProject = () => {
  const tabs = [
    { title: '全部' },
    { title: '成功' },
    { title: '失败' },
  ]

  return (
    <Tabs tabBarUnderlineStyle={{ backgroundColor: 'white'  }} tabBarTextStyle={{ color: 'white'  }} tabs={tabs} tabBarBackgroundColor="transparent">
      <Flex justify='around' wrap='wrap'>
        <Project type={1} />
        <Project type={2} />
        <Project type={3} />
        <Project type={3} />
      </Flex>
      <Flex direction='column' style={{ height: '100%', paddingHorizontal: adaptWidth(48), overflow: 'hidden' }}>
        <View style={{ height: '80%' }}><Empty /></View>
        <View style={{ width: '100%' }}><CustomButton title='去创作' /></View>
      </Flex>
      <View>
        <Text style={{ color: '#fff' }}>Content of Third Tab</Text>
      </View>
    </Tabs>
  )
}

export default MyProject