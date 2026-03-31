import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC, useEffect, useMemo, useState } from 'react'
import styles from './style'
import { Flex } from '@ant-design/react-native';
import CustomButton from '../../component/Button';
import { adaptWidth } from '../../utils/responsive_utils';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { getPayProduct } from '../../service/payments';
import { Pay } from '../../model/PayProduct';

const BecameVip = () => {
  const navigation = useNavigation()
  const [selectedPrice, setSelectedPrice] = useState(0);
  // const priceStepList = [
  //   { price: 4.88, title: '1天会员' },
  //   { price: 8.88, title: '3天会员' },
  //   { price: 88.88, title: '30会员' },
  //   { price: 365, title: '365会员' },
  // ]
  const [priceStepList, setPriceStepList] = useState<Pay[]>([])
  const list = [
    "需要会员功能不限量使用",
    "每日零点恢复每日积分，积分可以使用需要积分的功能，恢复数量：45",
    "本次购买会员，将会额外随机赠送积分",
    "获得专属的下载加速，以及换脸任务排队优先处理",
    "如果想不限量使用视频功能，请联系客服开通视频包月套餐"
  ];

  const getPriceStepList = async () => {
    console.log('111')
    const result = await getPayProduct();
    setPriceStepList(result.data.pay_product[0].pay_item)
  }

  const currentPrice = useMemo(() => {
    return priceStepList[selectedPrice] || {}
  }, [selectedPrice, priceStepList])

  useEffect(() => {
    getPriceStepList()
    navigation.setOptions({
      rightIcon: (
        <TouchableOpacity>
          <Flex align='center'>
            <View><Image source={require('../../assets/common/reload.png')} style={styles.reloadIcon} /></View>
            <Text style={styles.reloadText}>恢复购买</Text>
          </Flex>
        </TouchableOpacity>
      )
    })
  }, []);

  const Warp: FC<{ children: React.ReactNode, index: number }> = ({ children, index }) => {
    if (selectedPrice === index) {
      return (
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.priceItem, { borderColor: 'rgba(246, 135, 233, 1)' }]}
          colors={["rgba(98, 35, 234, 0.34)", "rgba(251, 138, 233, 0.34)"]}
        >
          {children}
        </LinearGradient>
      )
    }
    return (
      <View style={[styles.priceItem, { backgroundColor: 'rgba(61, 61, 79, 0.5)' }]}>
        {children}
      </View>
    )
  }

  return (
    <View style={{ height: '100%' }}>
      {/* 顶部的图片 */}
      <Image style={styles.topBackgound} source={require('../../assets/vip/background.png')} resizeMode="contain" />
      {/* 成为会员文案 */}
      <Flex direction='column' style={{ height: '100%' }}>
        <View style={{ height: adaptWidth(130), width: '100%' }} />
        {/* 上边区域 */}
        <View style={styles.container}>
          <Text style={styles.title}>成为会员</Text>
          {/* 每一项 */}
          <View>
            {list.map((text, index) => (
              <Flex align='start' key={`${index}`} style={styles.vipitem}>
                <Image style={styles.icon} source={require('../../assets/vip/icon.png')} />
                <Text style={styles.text}>{text}</Text>
              </Flex>
            ))}
          </View>
        </View>
        {/* 按钮区域 */}
        <View style={styles.buttonContainer}>
          <View style={styles.priceBox}>
            {priceStepList.map((item, index) => (
              <TouchableOpacity key={`${index}`} onPress={() => setSelectedPrice(index)}>
                <Warp index={index}>
                  <Flex justify='between' align='center' style={[{ height: '100%' }]}>
                    <Text style={styles.priceTitle}>{item.tip}</Text>
                    <Flex align='baseline'>
                      <Text style={styles.priceUnit}>¥</Text>
                      <Text style={styles.priceText}>{item.price || 0}</Text>
                    </Flex>
                  </Flex>
                </Warp>
              </TouchableOpacity>
            ))}
          </View>
          {priceStepList.length ? (<CustomButton title={`立即购买 ${currentPrice.price || 0}元`} />) : null}
          <Flex justify='center' align='center' style={{ marginTop: adaptWidth(20) }}>
            <Text style={styles.agreementText}>我已同意</Text>
            <TouchableOpacity><Text style={styles.underlineText}>用户协议</Text></TouchableOpacity>
            <Text style={styles.agreementText}>与</Text>
            <TouchableOpacity><Text style={styles.underlineText}>隐私政策</Text></TouchableOpacity>
          </Flex>
        </View>
      </Flex>
    </View>
  )
}

export default BecameVip