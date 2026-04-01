import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC, useMemo, useState } from 'react'
import { ActivityIndicator, Flex, Toast } from '@ant-design/react-native'
import style from './style'
import LinearGradient from 'react-native-linear-gradient'
import { adaptWidth } from '../../utils/responsive_utils'
import CustomButton from '../../component/Button'
import a from '@ant-design/react-native/lib/modal/alert'
import { RouteProp, useRoute } from '@react-navigation/native'
import { getImageChannel, getVideoChannel } from '../../service/huanlian'
import { Channl } from '../../model/Channl'
import { showImagePicker, uploadImageWithTemplate } from '../../utils/imageUtil'
import { FaceImageList, UploadPictureWIthFace } from '../../model/UploadPictureWIthFace'
import { getPyramidPosition } from '../../utils'
type DetailsRouteProp = RouteProp<{
  CreateAi: { type: number };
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
  const [selectedChannel, setSelectedChannel] = React.useState<number>(0);
  const [channelList, setChannelList] = React.useState<Channl[]>([]);
  const [templateInfo, setTemplateInfo] = useState<UploadPictureWIthFace>();
  const [templateLoading, setTemplateLoading] = useState(false);
  const [selectTemplateFaceUrl, setSelectTemplateFaceUrl] = useState('');
  const [targetInfo, setTargetInfo] = useState<UploadPictureWIthFace>();
  const [selectTargetUrl, setSelectTargetUrl] = useState('');
  // 获取换脸通道
  const getChannelList = async () => {
    const result = await (route.params.type === 1 ? getImageChannel() : getVideoChannel())
    setChannelList(result.data.tongdao);
  }

  React.useEffect(() => {
    getChannelList()
  }, [])

  // 当前的类型 1 图片 2 视频
  const currentType = useMemo(() => route.params.type, []);

  // 当前的渠道
  const currentChannel = useMemo(() => channelList[selectedChannel] || {}, [selectedChannel]);

  // 上传模板
  const onUploadTemplate = async () => {
    const result = await uploadImageWithTemplate(1, () => setTemplateLoading(true)).finally(() => setTemplateLoading(false));
    if (result.data) {
      setSelectTemplateFaceUrl(result.data.face_image_list[0].face_image_url)
      setTemplateInfo(result.data);
    }
  }

  // 上传目标人脸
  const onUploadTarget = async () => {
    const result = await uploadImageWithTemplate(2, () => Toast.loading("上传中")).finally(() => {
      Toast.removeAll()
      Toast.show('上传成功')
    });
    if (result.data) {
      console.log(result.data);
      if (result.data) {
        setSelectTargetUrl(result.data.face_image_list[0].face_image_url)
        setTargetInfo(result.data);
      }
      // setSelectTemplateFaceUrl(result.data.face_image_list[0].face_image_url)
      // setTemplateInfo(result.data);
    }
  }

  // 删除模板
  const onRemoveTemplate = () => {
    setTemplateInfo(undefined);
    setSelectTemplateFaceUrl('');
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
      <Text style={style.templateTitle}>上传模板{currentType === 1 ? '图片' : '视频'}</Text>
      <Text style={style.templateText}>支持多脸</Text>
    </>
  );

  // 判断是否禁用
  const disbaleButton = useMemo(() => {
    return !templateInfo || !targetInfo || selectedChannel;
  }, [templateInfo, targetInfo, selectedChannel])
  

  return (
    <Flex direction='column' style={{ height: '100%' }}>
      {/* 添加模板的盒子 */}
      <Flex direction='column' justify='center' align='center' style={style.templateBox}>
        {
          templateInfo ? (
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
        {templateLoading ? <Text style={style.templateTitle}>上传模板中...</Text> : !templateInfo ? baseTemplateView : (
          <>
            <Image source={{ uri: templateInfo.img_url }} style={style.templateImage} resizeMode='cover' />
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
        <View style={style.transformFace}>
          <Image source={{ uri: currentSelect.face_image_url }} style={{ width: '100%', height: '100%' }} />
        </View>
      </Flex>
      {/* 换脸通道 */}
      <View style={style.channelBox}>
        <View><Text style={style.channelText}>换脸通道</Text></View>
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
        <Image style={style.free} source={require('../../assets/ai/active-free.png')} />
        <View style={style.btnBox}><CustomButton disable={disbaleButton} title='开始换脸' /></View>
      </View>
    </Flex>
  )
}

export default CreateAi