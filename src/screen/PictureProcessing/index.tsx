import { Image, Text, TouchableOpacity, View } from 'react-native'
import React, { use, useContext, useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, Flex } from '@ant-design/react-native'
import styles from './style'
import { uploadImageWithTemplate } from '../../utils/imageUtil'
import LinearGradient from 'react-native-linear-gradient'
import { adaptWidth } from '../../utils/responsive_utils'
import { UploadPictureWIthFace } from '../../model/UploadPictureWIthFace'
import { Channl } from '../../model/Channl'
import { getData } from '../../utils/api'
import { EnhanceImage, GetAbilityBeautifulPrice, GetAbilityBeautifulPriceChannel, GetAbilityEnhanceChannel, GetAbilityEnhancePrice, RenLianMeiYan } from '../../service/huanlian'
import CustomButton from '../../component/Button'
import { ChannelPrice } from '../../model/ChannelPrice'
import UserContext from '../../context/userInfo'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { i18n } from '../../utils/i18'

type PictureRouteProp = RouteProp<{
  PictureProcessing: { type: number };
}, 'PictureProcessing'>;
const PictureProcessing = () => {
  const userInfo = useContext(UserContext);
  const navigation = useNavigation()
  const [templateLoading, setTemplateLoading] = useState(false);
  const [templateInfo, setTemplateInfo] = useState<UploadPictureWIthFace>();
  const [channelList, setChannelList] = React.useState<Channl[]>([]);
  const [selectedChannel, setSelectedChannel] = React.useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [price, setPrice] = useState<ChannelPrice>();
  const route = useRoute<PictureRouteProp>();
  // 当前的渠道
  const currentChannel = useMemo(() => channelList[selectedChannel] || {}, [channelList, selectedChannel]);
  const onUploadTemplate = async () => {
    const result = await uploadImageWithTemplate(1, () => setTemplateLoading(true)).finally(() => setTemplateLoading(false));
    if (result.data) {
      setTemplateInfo(result.data);
    }
  }

  // 获取渠道
  const getChannelList = async () => {
    const channelRequire = {
      1: GetAbilityEnhanceChannel,
      2: GetAbilityBeautifulPriceChannel,
    }
    const getChannel = channelRequire[route.params.type as keyof typeof channelRequire];
    const result = await getChannel()
    if (result.data) {
      setChannelList(result.data.tongdao)
    }
  }

  // 获取价格
  const getPrice = async () => {
    const channelRequire = {
      1: GetAbilityEnhancePrice,
      2: GetAbilityBeautifulPrice,
    }
    const getChannelPrice = channelRequire[route.params.type as keyof typeof channelRequire];
    const result = await getChannelPrice({ tongdao: currentChannel.tongdao_id })
    console.log('currentChannel price', result);
    setPrice(result.data);
  }

  useEffect(() => {
    getChannelList()
  }, [])

  useEffect(() => {
    if (channelList[selectedChannel]) {
      getPrice();
    }
  }, [selectedChannel, channelList]);

  // 删除模板
  const onRemoveTemplate = () => {
    setTemplateInfo(undefined);
  }

  // 没上传时候的图片
  const baseTemplateView = (
    <>
      <Text style={styles.templateTitle}>{i18n.t("common.uploadImage")}</Text>
    </>
  );

  //  点击变清晰
  const onClick = async () => { 
    setLoading(true);
    if (!userInfo.vip_time && (price || { price: 0 })!.price === -1) {
      navigation.navigate('BecameVip');
      return false
    }
    const requireFn = {
      1: EnhanceImage,
      2: RenLianMeiYan,
    }
    const fn = requireFn[route.params.type as keyof typeof requireFn];
    const { data } = await fn({
      tongdao: currentChannel.tongdao_id,
      templateId: templateInfo!.id
    }).finally(() => setLoading(false));
    navigation.navigate('ProjectDetails', { orderId: data.order_id });
  }

  const disable = useMemo(() => !currentChannel.tongdao_id || !templateInfo?.id, [currentChannel, templateInfo])

  console.log('templateInfo', templateInfo)

  return (
    <Flex direction='column' style={{ height: '100%' }}>
      <Flex direction='column' align='center' justify='center' style={styles.imageUpladBox}>
        {
          templateInfo ? (
            <TouchableOpacity style={styles.deleteBox} onPress={onRemoveTemplate}>
              <Image source={require('../../assets/project/delete.png')} style={styles.delete} />
            </TouchableOpacity>
          ) : null
        }
        {
          !templateInfo && !templateLoading ? (
            <TouchableOpacity style={styles.templateIconBox} onPress={onUploadTemplate}>
              <Image source={require('../../assets/ai/add.png')} style={styles.templateIcon} />
            </TouchableOpacity>
          ) : null
        }
        {templateLoading ? <View style={{ marginBottom: adaptWidth(20) }}><ActivityIndicator color={"#fff"} /></View> : null}
        {templateLoading ? <Text style={styles.templateTitle}>上传模板中...</Text> : !templateInfo ? baseTemplateView : (
          <>
            {templateInfo ? <Image source={{ uri: templateInfo.img_url }} style={styles.templateImage} resizeMode='cover' /> : null}
          </>
        )}
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[styles.blackBox]}
          colors={["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 1)"]}
        />
      </Flex>
      <View style={styles.configBox}>
        <View style={styles.channelBox}>
          <View><Text style={styles.channelText}>{i18n.t("createAI.channelTitle")}</Text></View>
          {/* 设置渠道 */}
          <Flex style={{ marginTop: adaptWidth(20), marginBottom: adaptWidth(16) }}>
            {
              channelList.map((item, index) => (
                <TouchableOpacity key={item.tongdao_id} style={[styles.channelItem, selectedChannel === index ? styles.channelItemActive : null]} onPressIn={() => setSelectedChannel(index)}>
                  <Text style={styles.channelItemText}>{item.tongdao_name}</Text>
                </TouchableOpacity>
              ))
            }
          </Flex>
          {/* 提示文案 */}
          <Text style={styles.channelTip}>{currentChannel.tongdao_desc}</Text>
        </View>
        <CustomButton loading={loading} disable={disable} title={
          route.params.type === 1 ? i18n.t("home.clearer") : i18n.t("home.FaceBeautification")
        } onPressOut={onClick} />
      </View>
    </Flex>
  )
}

export default PictureProcessing