import { Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import style from './style'
import { Image as ImageType } from '../../model/HomeInfo' 
import { Carousel, Flex, Icon, ViewProps } from '@ant-design/react-native'
import { adaptWidth } from '../../utils/responsive_utils'
import { useNavigation } from '@react-navigation/native'
import UserContext from '../../context/userInfo'
import { getHomeInfo } from '../../service/huanlian'
import { HomeInfo } from '../../model/HomeInfo'
import { chunkArray } from '../../utils'
import LinearGradient from 'react-native-linear-gradient'
import { i18n } from '../../utils/i18'
import { needLoading } from '../../utils/navigation'

const Home = () => {
  const navigation = useNavigation();
  const [height, setHeight] = React.useState(0)
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const carouselRef = useRef(null);
  const userInfo = useContext(UserContext)
  const [homeInfo, setHomeInfo] = useState<HomeInfo>({ fashion_images: [], fashion_videos: [], images_all_cate: [], videos_all_cate: []})

  const list = useMemo(() => {
    return [
      [
        // {
        //   id: 1,
        //   title: '去水印',
        //   icon: require('../../assets/home/tab/removeWatermark.png'),
        // },
        {
          id: 2,
          title: i18n.t("home.clearer"),
          icon: require('../../assets/home/tab/clarify.png'),
          onPress: () => navigation.navigate('PictureProcessing', { type: 1 }),
        },
        {
          id: 3,
          title: i18n.t("home.FaceBeautification"),
          icon: require('../../assets/home/tab/faceBeauty.png'),
          onPress: () => navigation.navigate('PictureProcessing', { type: 2 }),
        },
        // {
        //   id: 4,
        //   title: '图片风格化',
        //   icon: require('../../assets/home/tab/pictureStylization.png'),
        // },
      ],
      // [
      //   {
      //     id: 5,
      //     title: '文生图',
      //     icon: require('../../assets/home/tab/textToImage.png'),
      //   },
      //   {
      //     id: 6,
      //     title: '图生图',
      //     icon: require('../../assets/home/tab/imageToImage.png'),
      //   },
      //   {
      //     id: 7,
      //     title: '文生视频',
      //     icon: require('../../assets/home/tab/textToVedio.png'),
      //   },
      //   {
      //     id: 8,
      //     title: '图生视频',
      //     icon: require('../../assets/home/tab/imageToVideo.png'),
      //   },
      // ]
    ]
  }, []);

  // 获取高度
  const onLayout: ViewProps['onLayout'] = (e) => {
    setHeight(e.nativeEvent.layout.width);
  }
  // 轮播图信息
  const onHorizontalSelectedIndexChange = () => {
    // console.log('horizontal change to', index)
    // setSelectedIndex(index);
    console.log('111')
  }

  // 获取首页信息
  const getInfo = async () => {
    // console.log('getInfo')
    const result = await getHomeInfo()
    setHomeInfo(result.data)
  }

  // 轮播滚动项目
  const CarouselList = useMemo(() => {
    const list = [] as { type: 1 | 2, title: string, images: (HomeInfo['fashion_images'])[] }[];
    // 流行图片
    const fashionImage = {
      title: i18n.t("home.fashionImage"),
      type: 1 as 1 | 2,
      images: chunkArray(homeInfo.fashion_images.splice(0, 4), 2)
    }
    // 流行视频
    const fashionVideo = {
      title: i18n.t("home.fashionVideo"),
      type: 2 as 1 | 2,
      images: chunkArray(homeInfo.fashion_videos.splice(0, 4), 2)
    }
    if (fashionImage.images.length) {
      list.push(fashionImage)
    }
    if (fashionVideo.images.length) {
      list.push(fashionVideo)
    }
    homeInfo.images_all_cate.map((item) => {
      if (item.images.length) {
        list.push({
          title: item.cate_name,
          type: 1,
          images: chunkArray(item.images.splice(0, 4), 2)
        })
      }
    })
    homeInfo.videos_all_cate.map((item) => {
      if (item.videos.length) {
        list.push({
          title: item.cate_name,
          type: 2,
          images: chunkArray(item.videos.splice(0, 4), 2)
        })
      }
    })
    return list;
  }, [homeInfo]);

  // 跳转AI生成页面
  const onLink = (child: (ImageType) & { type: 1 | 2 }) => {
    navigation.navigate('CreateAi', child)
  }

  // 查看更多
  const onMore = (type: 1 | 2) => {
    navigation.navigate('TemplateList', { type: type })
  }

  useEffect(() => {
    getInfo()
  }, []);

  return (
    <ScrollView style={{ height: '100%' }}>
      {/* 顶部 */}
      <Flex justify='center' align='center' style={style.header}>
        {/* 右边的图标 */}
        <Flex style={{ position: 'absolute', left: adaptWidth(32), top: 0, bottom: 0 }}>
          {
            userInfo.jwt_token && (
              <Image source={userInfo.vip_time ? require('../../assets/home/super-vip.png') : require('../../assets/home/vip.png')} style={style.vipBox} />
            )
          }
        </Flex>
        {/* 中间的文本 */}
        {/* Swapify */}
        <View><Text style={style.headerText}>{i18n.t('swapify')}</Text></View>
        {/* 右边的内容 */}
        {
          userInfo.jwt_token ? (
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
          ) : <View />
        }
      </Flex>
      {/* 容器 */}
      <View style={style.container}>
        {/* 上边 */}
        <Flex justify="between">
          {/* 照相机 */}
          <TouchableOpacity style={style.touchBox} onPress={() => needLoading(() => navigation.navigate('CreateAi', { type: 1 }))}>
            <ImageBackground style={style.touchBox} source={require('../../assets/home/background.png')} >
              <Image source={require('../../assets/home/camera.png')} style={style.iconImage} />
              <Text style={style.text}>{i18n.t("home.createAiPictrue")}</Text>
            </ImageBackground>
          </TouchableOpacity>
          {/* 视频 */}
          <TouchableOpacity style={style.touchBox} onPress={() => needLoading(() => navigation.navigate('CreateAi', { type: 2 }))}>
            <ImageBackground style={style.touchBox} source={require('../../assets/home/background.png')}>
              <Image source={require('../../assets/home/video.png')} style={style.iconImage} />
              <Text style={style.text}>{i18n.t("home.createAiVideo")}</Text>
            </ImageBackground>
          </TouchableOpacity>
        </Flex>
        {/* 中间的图片 */}
        <View style={{ marginTop: adaptWidth(32), marginHorizontal: adaptWidth(16) }}>
          <Carousel
            style={[style.imageBox, { height: (height * 2) + adaptWidth(50) }]}
            selectedIndex={selectedIndex}
            // autoplay
            dots={false}
            infinite
            onScrollAnimationEnd={onHorizontalSelectedIndexChange}
            ref={carouselRef}>
            {
              CarouselList.map((item, index) => {
                return (
                  <View style={{ width: '100%' }} key={`${index}`}>
                    {
                      item.images.map((arr, childIndex) => (
                        <Flex key={`${childIndex}`}>
                          {
                            arr.map((child) => (
                              <TouchableOpacity key={child.i_id} style={[style.imageItem, { height: height }]} onLayout={onLayout} onPress={() => needLoading(() => onLink({ ...child, type: item.type }))}>
                                {<Image resizeMode='contain' source={{ uri: child.thumbnail }} style={{ width: '100%', height: '100%' }} />}
                              </TouchableOpacity>
                            ))
                          }
                        </Flex>
                      ))
                    }
                    <LinearGradient
                      start={{ x: 0, y: 0 }}
                      end={{ x: 0, y: 1 }}
                      style={[style.toastBox]}
                      colors={["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 1)"]}
                    >
                      <Flex justify='between'>
                        <View>
                          <Text style={style.moreImageText}>{item.title}</Text>
                        </View>
                        <TouchableOpacity onPress={() => onMore(item.type)}>
                          <Flex align='center'>
                            <Text style={[style.moreImageText, { color: '#999', marginRight: 5 }]}>
                              {i18n.t('home.more')}
                            </Text>
                            <Icon name={'right'} color='#999' size={adaptWidth(28)} />
                          </Flex>
                        </TouchableOpacity>
                      </Flex>
                    </LinearGradient>
                    <View style={{ width: '100%', height: adaptWidth(50), backgroundColor: '#000' }}></View>
                  </View>
                )
              })
            }
          </Carousel>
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
                        <TouchableOpacity key={item.id} style={style.tabItem} onPress={item.onPress}>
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
    </ScrollView>
  )
}

export default Home