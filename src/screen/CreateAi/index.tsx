import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import { Flex } from '@ant-design/react-native'
import style from './style'
import LinearGradient from 'react-native-linear-gradient'
import { adaptWidth } from '../../utils/responsive_utils'
import CustomButton from '../../component/Button'
import a from '@ant-design/react-native/lib/modal/alert'

const channel = [
  { id: 1, name: '渠道1' },
  { id: 2, name: '渠道2' },
  { id: 3, name: '渠道3' },
]

const FaceList: FC<{ list: [string, string, string], type: 1 | 2 }> = ({ list, type }) => {
  return (
    <View style={[style.faceImageBox, { [type === 1 ? 'left' : 'right']: adaptWidth(100) }]}>
      <View style={[style.faceImage, { backgroundColor: 'red', top: -30, [type === 1 ? 'left' : 'right']: -10, zIndex: 3 }]}></View>
      <View style={[style.faceImage, { backgroundColor: 'blue', top: 0, [type === 1 ? 'left' : 'right']: 0, zIndex: 2 }]}></View>
      <View style={[style.faceImage, { backgroundColor: 'green', top: 30, [type === 1 ? 'left' : 'right']: -10, zIndex: 1 }]}></View>
    </View>
  )
}

const CreateAi = () => {
  const [selectedChannel, setSelectedChannel] = React.useState<number>(0);
  const [channelList, setChannelList] = React.useState<typeof channel>([]);

  React.useEffect(() => {
    // 获取换脸通道
    setChannelList(channel)
  }, [])

  return (
    <Flex direction='column' style={{ height: '100%' }}>
      {/* 添加模板的盒子 */}
      <Flex direction='column' justify='center' align='center' style={style.templateBox}>
        <TouchableOpacity style={style.templateIconBox}>
          <Image source={require('../../assets/ai/add.png')} style={style.templateIcon} />
        </TouchableOpacity>
        <Text style={style.templateTitle}>上传模板图片</Text>
        <Text style={style.templateText}>支持多脸</Text>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[style.blackBox]}
          colors={["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 1)"]}
        />
      </Flex>
      {/* 查询出来的人脸 */}
      <Flex justify='center' align='center' style={style.faceBox}>
        <FaceList list={['1', '2', '3']} type={1} />
        <FaceList list={['1', '2', '3']} type={2} />
        {/* 查询出来的人脸或者添加人脸 */}
        <TouchableOpacity>
          <Image source={require('../../assets/ai/add-icon.png')} style={style.faceIcon} />
        </TouchableOpacity>
        {/* 转 */}
        <View>
          <Image source={require('../../assets/ai/transform.png')} style={style.transformIcon} />
        </View>
        <View style={style.transformFace}>
        </View>
      </Flex>
      {/* 换脸通道 */}
      <View style={style.channelBox}>
        <View><Text style={style.channelText}>换脸通道</Text></View>
        {/* 设置渠道 */}
        <Flex style={{ marginTop: adaptWidth(20), marginBottom: adaptWidth(16) }}>
          {
            channelList.map((item) => (
              <TouchableOpacity key={item.id} style={[style.channelItem, selectedChannel === item.id ? style.channelItemActive : null]} onPressIn={() => setSelectedChannel(item.id)}>
                <Text style={style.channelItemText}>{item.name}</Text>
              </TouchableOpacity>
            ))
          }
        </Flex>
        {/* 提示文案 */}
        <Text style={style.channelTip}>基础版，本算法效果普通</Text>
      </View>
      {/* 按钮 */}
      <View style={{ width: '100%', position: 'relative' }}>
        <Image style={style.free} source={require('../../assets/ai/active-free.png')} />
        <View style={style.btnBox}><CustomButton title='开始换脸' /></View>
      </View>
    </Flex>
  )
}

export default CreateAi