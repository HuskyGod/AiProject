import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Image as ImageType } from '../../model/HomeInfo' 
import React, { FC, useContext, useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, Flex, Modal, Toast } from '@ant-design/react-native'
import style from './style'
import LinearGradient from 'react-native-linear-gradient'
import { adaptWidth } from '../../utils/responsive_utils'
import CustomButton from '../../component/Button'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { getAbilityImageRonghePrice, getAbilityVideoRonghePrice, getImageChannel, getVideoChannel, ImageRongHe, VideoRongHe } from '../../service/huanlian'
import { Channl } from '../../model/Channl'
import { showImagePicker, showSelectVideo, uploadImageWithTemplate, uploadVideoWithTemplate } from '../../utils/imageUtil'
import { FaceImageList, UploadPictureWIthFace } from '../../model/UploadPictureWIthFace'
import { getPyramidPosition } from '../../utils'
import { UploadVideoWIthFace } from '../../model/UploadVideoWIthFace'
import Video from 'react-native-video'
import { ChannelPrice } from '../../model/ChannelPrice'
import UserContext from '../../context/userInfo'
import { i18n } from '../../utils/i18'
type DetailsRouteProp = RouteProp<{
  CreateAi: { type: number } & (ImageType);
}, 'CreateAi'>;

// 渲染人脸
const FaceList: FC<{ value?: string, list: FaceImageList[], type: 1 | 2, onClick?: (url: string) => void  }> = ({ value, list, type, onClick }) => {
  return (
    <View style={[style.faceImageBox, { [type === 1 ? 'left' : 'right']: adaptWidth(100) }]}>
      {/* <View style={[style.faceImage, { backgroundColor: 'red', top: -30, [type === 1 ? 'left' : 'right']: -10, zIndex: 3 }]}></View>
      <View style={[style.faceImage, { backgroundColor: 'blue', top: 0, [type === 1 ? 'left' : 'right']: 0, zIndex: 2 }]}></View>
      <View style={[style.faceImage, { backgroundColor: 'green', top: 30, [type === 1 ? 'left' : 'right']: -10, zIndex: 1 }]}></View> */}
      {list.map((item, index) => {
        const option = getPyramidPosition(index);
        const topCheck = (option.layer) % 2 === 0 && option.position === 0;
        const offest = (option.position + 1) % 2 === 0 ? -30 : 30;
        console.log(type, value === item.face_image_url);
        return (
          <TouchableOpacity key={item.face_image_url} onPress={() => onClick && onClick(item.face_image_url!)} style={
            [style.faceImage, { borderColor: value === item.face_image_url ? 'rgba(249, 137, 233, 1)' : '#fff', top: -(topCheck ? 0 : (option.layer) * offest), [type === 1 ? 'left' : 'right']: -((option.layer) * 10), zIndex: list.length - index }]}>
            <Image source={{ uri: item.face_image_url }} style={{ width: '100%', height: '100%' }} />
            {/* <Text style={{ color: 'white', textAlign: 'center', lineHeight: 30 }}>{`${index}-${option.position}`}</Text> */}
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

const CreateAi = () => {
  const route = useRoute<DetailsRouteProp>();
  const navigation = useNavigation()
  const [selectedChannel, setSelectedChannel] = React.useState<number>(0);
  const [channelList, setChannelList] = React.useState<Channl[]>([]);
  const [templateInfo, setTemplateInfo] = useState<UploadPictureWIthFace>();
  const [templateLoading, setTemplateLoading] = useState(false);
  const [selectTemplateFaceUrl, setSelectTemplateFaceUrl] = useState('');
  const [targetInfo, setTargetInfo] = useState<UploadPictureWIthFace>();
  const [selectTargetUrl, setSelectTargetUrl] = useState('');
  const [videoInfo, setVideoInfo] = useState<UploadVideoWIthFace>();
  const [videoFaceType, setVideoFaceType] = useState<1 | 2>();
  const [price, setPrice] = useState<ChannelPrice>()
  const [loading, setLoading] = useState<boolean>(false)
  const userInfo = useContext(UserContext)
  // 获取换脸通道
  const getChannelList = async () => {
    const result = await (route.params.type === 1 ? getImageChannel() : getVideoChannel({ 'type': videoFaceType!, 'template_id': videoInfo?.i_id! }))
    console.log('result', result);
    setChannelList(result.data.tongdao);
  }

  // 当前的类型 1 图片 2 视频
  const currentType = useMemo(() => route.params.type, []);

  // 初始化处理
  const onInit = () => {
    console.log('route.params', route.params)
    if (!route.params.i_id) return false;
    if (currentType === 1) {
      setTemplateInfo({
        id: route.params.i_id as number,
        img_url: route.params.image,
        face_image_list: route.params.face_image_list,
      });
      setSelectTemplateFaceUrl(route.params.face_image_list[0].face_image_url)
    } else {
      setVideoFaceType(1);
      setVideoInfo({
        i_id: route.params.i_id as number,
        video_url: route.params.video!,
        duration:  route.params.duration!
      });
    }
  }

  React.useEffect(() => {
    if (currentType === 1) {
      getChannelList()
    }
    if (currentType === 2 && videoInfo?.i_id && videoFaceType) {
      getChannelList()
    }
  }, [currentType, videoInfo, videoFaceType])

  useEffect(() => {
    onInit()
  }, []);

  // 当前的渠道
  const currentChannel = useMemo(() => channelList[selectedChannel] || {}, [channelList, selectedChannel]);

  // 上传模板
  const onUploadTemplate = async () => {
    if (currentType === 1) {
      const result = await uploadImageWithTemplate(1, () => setTemplateLoading(true)).finally(() => setTemplateLoading(false));
      if (result.data) {
        setSelectTemplateFaceUrl(result.data.face_image_list[0].face_image_url)
        setTemplateInfo(result.data);
      }
    } else {
      const result = await uploadVideoWithTemplate(() => setTemplateLoading(true)).finally(() => setTemplateLoading(false));
      console.log('result', result)
      if (result.data) {
        setVideoInfo(result.data)
        Modal.alert(i18n.t("common.hint"), i18n.t("toast.hasUploadWithMultipleFaces"), [
          {
            text: i18n.t("createAI.singleFace"),
            onPress: () => {
              setVideoFaceType(1);
            },
          },
          {
            text: i18n.t("createAI.multipleFaces"),
            onPress: async () => {
              setVideoFaceType(2);
              const result = await uploadImageWithTemplate(2, () => Toast.loading("上传中")).finally(() => Toast.removeAll());
              console.log('result', result);
              if (result.data && result.data.face_image_list.length === 1) {
                setSelectTemplateFaceUrl(result.data.face_image_list[0].face_image_url)
                setTemplateInfo(result.data);
              } else {
                reUploadInfo();
              }
            },
          },
        ])
      }
    }
  }

  const onUploadViewTemplateFace = async () => {
    const result = await uploadImageWithTemplate(2, () => Toast.loading("上传中")).finally(() => Toast.removeAll());
    if (result.data && result.data.face_image_list.length === 1) {
      setSelectTemplateFaceUrl(result.data.face_image_list[0].face_image_url)
      setTemplateInfo(result.data);
    } else {
      reUploadInfo()
    }
  }

  // 重新上传张人脸 (视频上传后多人脸处理 )
  const reUploadInfo = () => {
    Modal.alert(i18n.t("common.hint"), i18n.t("toast.uploadSingleFace"), [
      { text: i18n.t("toast.close"), style: 'cancel' },
      { text: i18n.t("toast.reupload"), onPress: async () => {
        onUploadViewTemplateFace();
      } },
    ])
  }

  // 上传目标人脸
  const onUploadTarget = async () => {
    uploadImageWithTemplate(2, () => Toast.loading({ content: i18n.t("toast.uploading"), duration: 0 })).then((result) => {
      if (result.data) {
        Toast.removeAll()
        setSelectTargetUrl(result.data.face_image_list[0].face_image_url)
        setTargetInfo(result.data);
        setTimeout(() => {
          Toast.show(i18n.t("toast.uploadSuccess"))
        }, 50)
      }
    })
  }

  // 删除模板
  const onRemoveTemplate = () => {
    setTemplateInfo(undefined);
    setSelectTemplateFaceUrl('');
    setVideoInfo(undefined)
  }

  // 模板拆开选中的人脸返回选中的和没选中的人脸
  const [currentSelect, templateFaceList] = useMemo(() => {
    if (!templateInfo) return [{} as FaceImageList, [] as FaceImageList[]];
    const find = templateInfo.face_image_list.find(item => item.face_image_url === selectTemplateFaceUrl) || {} as FaceImageList;
    const list = templateInfo.face_image_list.filter(item => item.face_image_url !== selectTemplateFaceUrl);
    return [find, list]
  }, [templateInfo, selectTemplateFaceUrl])

  // 模板人脸对象拆开选中的人脸返回选中的和没选中的人脸
  const [currentSelectTarget, targetFaceList] = useMemo(() => {
    if (!targetInfo) return [{} as FaceImageList, [] as FaceImageList[]];
    const find = targetInfo.face_image_list.find(item => item.face_image_url === selectTargetUrl) || {} as FaceImageList;
    const list = targetInfo.face_image_list;
    return [find, list]
  }, [targetInfo, selectTargetUrl])

  // 没上传时候的图片
  const baseTemplateView = (
    <>
      <Text style={style.templateTitle}>{currentType === 1 ? i18n.t("createAI.uploadTemplateImage") : i18n.t("createAI.uploadTemplateVideo")}</Text>
      <Text style={style.templateText}>{i18n.t("createAI.suppotMultiple")}</Text>
    </>
  );

  // 判断是否禁用
  const disbaleButton = useMemo(() => {
    if (currentType === 1) return !templateInfo || !targetInfo || !currentChannel;
    return (videoFaceType === 2 ? !templateInfo?.id : false) || !videoInfo || !targetInfo || !currentChannel;
  }, [currentType, templateInfo, targetInfo, currentChannel, videoFaceType])

  // 提示错误信息
  const errorMessage = useMemo(() => {
    if (!targetInfo) {
      return i18n.t("toast.uploadImage")
    }
    if ((currentType === 1 && !templateInfo?.id) || (currentType === 2 && !videoInfo)) {
      return i18n.t("toast.uploadTemplate")
    }
    // 上传视频时又选择类型为多个人脸需要上传单人脸图
    if (!templateInfo?.id && currentType === 2 && videoFaceType === 2) {
      return i18n.t("toast.uploadTemplateFace")
    }
    return ""
  }, [videoFaceType, targetInfo])

  // 获取价格 '获取渠道信息中'
  const getPrice = async () => {
    Toast.loading(i18n.t("createAI.channelInformationing"));
    const result = await (currentType === 1 ? getAbilityImageRonghePrice({ tongdao: currentChannel.tongdao_id, template_id: templateInfo?.id! }) : getAbilityVideoRonghePrice({ tongdao: currentChannel.tongdao_id, template_id: videoInfo?.i_id! }));
    console.log('currentChannel price', result);
    Toast.removeAll();
    setPrice(result.data)
  }

  // 视频/图片融合
  const onPress = async () => {
    if (!userInfo.vip_time && (price || { price: 0 })!.price === -1) {
      navigation.navigate('BecameVip');
      return false
    }
    setLoading(true);
    if (currentType === 1) {
      await ImageRongHe({
        tongdao: currentChannel.tongdao_id,
        template_id: templateInfo?.id!,
        target_id: targetInfo?.id!,
        face_match_list: { select_target_face_info: currentSelectTarget.face_rect, select_muban_face_info: currentSelect.face_rect }
      }).then(({ data }) => {
        if (data?.order_id) {
          navigation.navigate('ProjectDetails', { orderId: data.order_id });
        }
      }).finally(() => setLoading(false));
    } else {
      await VideoRongHe({
        tongdao: currentChannel.tongdao_id,
        template_id: videoInfo?.i_id!,
        target_id: targetInfo?.id!,
        select_target_face_info: currentSelectTarget.face_rect,
        ref_id: videoFaceType === 2 ? templateInfo?.id : undefined
      }).then(({ data }) => {
        if (data) {
          navigation.navigate('MyProject');
        }
      }).finally(() => setLoading(false));
    }
    // navigation.goBack();
  }

  useEffect(() => {
    if (currentChannel.tongdao_id && (templateInfo?.id || videoInfo?.i_id)) {
      getPrice();
    }
  }, [currentChannel, templateInfo, videoInfo])

  return (
    <Flex direction='column' style={{ height: '100%' }}>
      {/* 添加模板的盒子 */}
      <Flex direction='column' justify='center' align='center' style={style.templateBox}>
        {
          templateInfo || videoInfo ? (
            <TouchableOpacity style={style.deleteBox} onPress={onRemoveTemplate}>
              <Image source={require('../../assets/project/delete.png')} style={style.delete} />
            </TouchableOpacity>
          ) : null
        }
        {
          !templateInfo && !templateLoading ? (
            <TouchableOpacity style={style.templateIconBox} onPress={onUploadTemplate}>
              <Image source={require('../../assets/ai/add.png')} style={style.templateIcon} />
            </TouchableOpacity>
          ) : null
        }
        {templateLoading ? <View style={{ marginBottom: adaptWidth(20) }}><ActivityIndicator color={"#fff"} /></View> : null}
        {templateLoading ? <Text style={style.templateTitle}>{i18n.t("createAI.uploadTemplate")}...</Text> : !templateInfo && !videoInfo ? baseTemplateView : (
          <>
            {templateInfo ? <Image source={{ uri: templateInfo.img_url }} style={style.templateImage} resizeMode='cover' /> : null}
            {videoInfo ?  <Video source={{ uri: videoInfo.video_url }}style={style.templateImage} resizeMode="contain" /> : null}
          </>
        )}
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[style.blackBox]}
          colors={["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 1)"]}
        />
      </Flex>
      {/* 查询出来的人脸 */}
      <Flex justify='center' align='center' style={style.faceBox}>
        <FaceList value={currentSelectTarget.face_image_url} onClick={(url) => setSelectTargetUrl(url)} list={targetFaceList} type={1} />
        <FaceList list={templateFaceList} onClick={(url) => setSelectTemplateFaceUrl(url)} type={2} />
        {/* 查询出来的人脸或者添加人脸 */}
        <TouchableOpacity onPress={onUploadTarget}>
          <Image source={require('../../assets/ai/add-icon.png')} style={style.faceIcon} />
        </TouchableOpacity>
        {/* 转 */}
        <View>
          <Image source={require('../../assets/ai/transform.png')} style={style.transformIcon} />
        </View>
        {
          videoFaceType === 2 && !(currentSelect.face_image_url) ? (
            <TouchableOpacity style={style.transformFace} onPress={onUploadViewTemplateFace} />
          ) : (
            <View style={style.transformFace}>
              <Image source={{ uri: currentSelect.face_image_url }} style={{ width: '100%', height: '100%' }} />
            </View>
          )
        }
      </Flex>
      {/* 换脸通道 */}
      <View style={style.channelBox}>
        <View><Text style={style.channelText}>{i18n.t("createAI.channelTitle")}</Text></View>
        {/* 设置渠道 */}
        <Flex style={{ marginTop: adaptWidth(20), marginBottom: adaptWidth(16) }}>
          {
            channelList.map((item, index) => (
              <TouchableOpacity key={item.tongdao_id} style={[style.channelItem, selectedChannel === index ? style.channelItemActive : null]} onPressIn={() => setSelectedChannel(index)}>
                <Text style={style.channelItemText}>{item.tongdao_name}</Text>
              </TouchableOpacity>
            ))
          }
        </Flex>
        {/* 提示文案 */}
        <Text style={style.channelTip}>{currentChannel.tongdao_desc}</Text>
      </View>
      {/* 按钮 */}
      <View style={{ width: '100%', position: 'relative' }}>
        {price?.price === 0 ? (<Image style={style.free} source={require('../../assets/ai/active-free.png')} />) : null}
        <View style={style.btnBox}><CustomButton errorMeesage={errorMessage} loading={loading} disable={!!disbaleButton} title={i18n.t("createAI.startToCreate")} onPressOut={onPress} /></View>
      </View>
    </Flex>
  )
}

export default CreateAi