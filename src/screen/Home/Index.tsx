import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext, useMemo, useRef } from 'react'
import style from './style'
import { Carousel, Flex, Icon, ViewProps } from '@ant-design/react-native'
import { adaptHeight, adaptWidth } from '../../utils/responsive_utils'
import { useNavigation } from '@react-navigation/native'
import UserContext from '../../context/userInfo'

const Home = () => {
  const navigation = useNavigation();
  const [height, setHeight] = React.useState(0)
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const carouselRef = useRef(null);
  const userInfo = useContext(UserContext)

  const list = useMemo(() => {
    return [
      [
        {
          id: 1,
          title: '去水印',
          icon: require('../../assets/home/tab/removeWatermark.png'),
        },
        {
          id: 2,
          title: '变清晰',
          icon: require('../../assets/home/tab/clarify.png'),
        },
        {
          id: 3,
          title: '人脸美颜',
          icon: require('../../assets/home/tab/faceBeauty.png'),
        },
        {
          id: 4,
          title: '图片风格化',
          icon: require('../../assets/home/tab/pictureStylization.png'),
        },
      ],
      [
        {
          id: 5,
          title: '文生图',
          icon: require('../../assets/home/tab/textToImage.png'),
        },
        {
          id: 6,
          title: '图生图',
          icon: require('../../assets/home/tab/imageToImage.png'),
        },
        {
          id: 7,
          title: '文生视频',
          icon: require('../../assets/home/tab/textToVedio.png'),
        },
        {
          id: 8,
          title: '图生视频',
          icon: require('../../assets/home/tab/imageToVideo.png'),
        },
      ]
    ]
  }, []);
  const onLayout: ViewProps['onLayout'] = (e) => {
    console.log('onLayout', e.nativeEvent.layout)
    setHeight(e.nativeEvent.layout.width);
  }

  const onHorizontalSelectedIndexChange = (index: number) => {
    console.log('horizontal change to', index)
    setSelectedIndex(index);
  }

  return (
    <View>
      {/* 顶部 */}
      <Flex justify='center' align='center' style={style.header}>
        {/* 右边的图标 */}
        <Flex style={{ position: 'absolute', left: adaptWidth(32), top: 0, bottom: 0 }}>
          <Image source={require('../../assets/home/super-vip.png')} style={style.vipBox} />
          <Image source={require('../../assets/home/vip.png')} style={style.vipBox} />
        </Flex>
        {/* 中间的文本 */}
        <View><Text style={style.headerText}>Swapify</Text></View>
        {/* 右边的内容 */}
        <Flex align='center' style={[style.integrationWarp]}>
          {/* 临时的 */}
          <Flex style={[style.integrationBox, style.integrationBoxBorder]}>
            <Image source={require('../../assets/home/temporary.png')} style={style.integrationIcon} />
            <Text style={style.integrationText}>{userInfo.daily_score}</Text>
          </Flex>
          {/* 永久的 */}
          <Flex style={[style.integrationBox]}>
            <Image source={require('../../assets/home/everlasting.png')} style={style.integrationIcon} />
            <Text style={style.integrationText}>{userInfo.long_score}</Text>
          </Flex>
        </Flex>
      </Flex>
      {/* 容器 */}
      <View style={style.container}>
        {/* 上边 */}
        <Flex justify="between">
          {/* 照相机 */}
          <TouchableOpacity style={style.touchBox} onPress={() => navigation.navigate('CreateAi')}>
            <ImageBackground style={style.touchBox} source={require('../../assets/home/background.png')} >
              <Image source={require('../../assets/home/camera.png')} style={style.iconImage} />
              <Text style={style.text}>AI 图片创作</Text>
            </ImageBackground>
          </TouchableOpacity>
          {/* 视频 */}
          <TouchableOpacity style={style.touchBox} onPress={() => navigation.navigate('BecameVip')}>
            <ImageBackground style={style.touchBox} source={require('../../assets/home/background.png')}>
              <Image source={require('../../assets/home/video.png')} style={style.iconImage} />
              <Text style={style.text}>AI 视频创作</Text>
            </ImageBackground>
          </TouchableOpacity>
        </Flex>
        {/* 中间的图片 */}
        <View style={{ position: 'relative', marginTop: adaptWidth(32), marginHorizontal: adaptWidth(16) }}>
          <Carousel
            style={[style.imageBox, { height: height * 2 }]}
            selectedIndex={selectedIndex}
            autoplay
            infinite
            afterChange={onHorizontalSelectedIndexChange}
            ref={carouselRef}>
            <View style={{ width: '100%' }}>
              {/* 上面2幅图 */}
              <Flex>
                <View style={[style.imageItem, { height: height }]} onLayout={onLayout}>
                </View>
                <View style={[style.imageItem, { height: height }]}>
                </View>
              </Flex>
              {/* 下面2幅图 */}
              <Flex>
                <View style={[style.imageItem, { height: height }]}>
                </View>
                <View style={[style.imageItem, { height: height }]}>
                </View>
              </Flex>
            </View>
          </Carousel>
          {/* 图片组合和更多 */}
          <Flex justify='between' style={style.toastBox}>
            <View>
              <Text style={style.moreImageText}>图片组合</Text>
            </View>
            <Flex align='center'>
              <Text style={[style.moreImageText, { color: '#999', marginRight: 5 }]}>更多</Text>
              <Icon name={'right'} color='#999' size={adaptWidth(28)} />
            </Flex>
          </Flex>
        </View>
        {/* 每一项 */}
        <View style={style.tabBox}>
          {
            list.map((item, index) => {
              return (
                <Flex key={index} style={style.tabItemBox}>
                  {
                    item.map((item) => {
                      return (
                        <TouchableOpacity key={item.id} style={style.tabItem}>
                          <Flex direction='column' style={{ width: '100%'}}>
                            <Image source={item.icon} style={style.tabItemImage} />
                            <View style={{ width: '100%' }}><Text style={style.tabItemText}>{item.title}</Text></View>
                          </Flex>
                        </TouchableOpacity>
                      )
                    })
                  }
                </Flex>
              )
            })
          }
        </View>
        {/* <Text style={{ color: '#fff' }}>Home</Text> */}
      </View>
    </View>
  )
}

export default Home