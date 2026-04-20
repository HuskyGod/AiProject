import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC, useContext, useEffect, useMemo, useState } from 'react'
import styles from './style'
import { Flex, Modal, Toast } from '@ant-design/react-native';
import CustomButton from '../../component/Button';
import { adaptWidth } from '../../utils/responsive_utils';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { getPayProduct, GooglePay } from '../../service/payments';
import { Pay } from '../../model/PayProduct';
import getPaymentRequest from '../../utils/GooglePlay';
import UserContext from '../../context/userInfo';
import { PaymentRequest } from '@google/react-native-make-payment';
import { ErrorCode,  getAvailablePurchases,  Purchase,  SubscriptionOffer, useIAP } from 'react-native-iap';
import { i18n } from '../../utils/i18';

const BecameVip = () => {
  const navigation = useNavigation()
  const userInfo = useContext(UserContext)
  const [loading, setLoading] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState(0);
  // const [purchase, setPurchase] = useState<Purchase>();
  const {connected, subscriptions, fetchProducts, requestPurchase, finishTransaction} =
  useIAP({
    onPurchaseSuccess: async (purchase) => {
      console.log('Purchase successful:', purchase);
      onPayFromToken(purchase, false)
      // Validate on your server, then finish
      
    },
    onPurchaseError: (error) => {
      if (error.code !== ErrorCode.UserCancelled) {
        Alert.alert('Error', error.message);
      }
    },
    onError: (error) => {
      if (error.message.includes("facebook::jni::JniException error")) {
        // Modal.alert(i18n.t("common.hint"), i18n.t("toast.googlePayError"));
        Modal.alert(i18n.t("common.hint"), i18n.t("toast.googlePayError"), [
          { text: i18n.t("toast.confirm"), style: 'cancel' }
        ])
      }
    },
  });
  const [payId, setPayId] = useState<string>('');
  const [priceStepList, setPriceStepList] = useState<SubscriptionOffer[]>([])
  const list = [
    i18n.t("becameVip.desc_1"),
    i18n.t("becameVip.desc_2"),
    i18n.t("becameVip.desc_3"),
    i18n.t("becameVip.desc_4"),
    i18n.t("becameVip.desc_5")
  ];

  // 获取订阅列表
  const getPriceStepList = async () => {
    const result = await getPayProduct();
    const payId = result.data.pay_product[0].pay_id!
    setPayId(payId)
    try {
      // 获取账号是否有购买过订阅
      getReStoreProducts(payId)
      await fetchProducts({skus: [payId], type: 'subs'}).catch(() => {
        console.log('error')
      });
    } catch (error) {
      console.log(error);
    }
  }

  // 通过token调后端订阅
  const onPayFromToken = async (purchase: Purchase, reStore: boolean) => {
    setLoading(true);
    await GooglePay({
        productId: payId,
        purchaseToken: purchase.purchaseToken!,
        ziId: currentPrice.id,
        price: `${currentPrice.price}`,
        currency: currentPrice.currency!,
        restore: reStore ? 1 : 0
      }).then(async () => {
        await finishTransaction({purchase, isConsumable: true});
        setTimeout(() => {
          Toast.show(i18n.t("toast.subscribeSuccess"));
          userInfo.reload();
          navigation.goBack();
        });
      }).finally(() => {
        setLoading(false);
        Toast.removeAll();
      });
  };

  // 获取账号是否有购买过订阅 (买过才能购买产品)
  const getReStoreProducts = async (payId: string) => {
    const purchases = await getAvailablePurchases();
    if (purchases && purchases.length > 0) {
      // 2. 处理恢复的购买记录
      purchases.map(purchase => {
        console.log('购买记录', purchase);
        if (purchase.productId === payId) {
          // 解锁订阅功能
          navigation.setOptions({
            rightIcon: (
              <TouchableOpacity onPress={() => onPayFromToken(purchase, true)}>
                <Flex align='center'>
                  <View><Image source={require('../../assets/common/reload.png')} style={styles.reloadIcon} /></View>
                  <Text style={styles.reloadText}>{i18n.t("becameVip.restorePurchase")}</Text>
                </Flex>
              </TouchableOpacity>
            )
          })
          console.log('恢复订阅成功');
        }
      })
      // console.log('找到可购买的订阅啦');
    } else {
      console.log('没有恢复的订阅记录');
    }
  }

  // 当前选中的价格
  const currentPrice = useMemo(() => {
    return priceStepList[selectedPrice] || {}
  }, [selectedPrice, priceStepList])

  useEffect(() => {
    if (connected) {
      getPriceStepList()
    }
  }, [connected])

  useEffect(() => {
    console.log('subscriptions', subscriptions)
    if (subscriptions.length) {
      setPriceStepList(subscriptions[0].subscriptionOffers!)
    }
  }, [subscriptions])

  // 调用谷歌支付
  const onPressOut = async (repay: boolean, purchases?: Purchase) => {
    if (loading) return false;
    if (repay) {
      
    }
    await requestPurchase({
      request: {
        apple: {sku: currentPrice.id},
        google: {
          skus: [payId],
          obfuscatedAccountId: userInfo.uid,
          subscriptionOffers:
            priceStepList.map((offer) => ({
              sku: payId,
              offerToken: offer.offerTokenAndroid!,
            })) || [],
        },
      },
      type: 'subs',
    })
  }

  // useEffect(() => {
  //   // getPriceStepList()
  // }, []);

  useEffect(() => {
    if (currentPrice) {
      // requestSubscription(currentPrice.id)
    }
  }, [
    currentPrice
  ])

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
          <Text style={styles.title}>{i18n.t("myCenter.beCameVip")}</Text>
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
                    <Text style={styles.priceTitle}>{item.period?.unit}</Text>
                    <Flex align='baseline'>
                      <Text style={styles.priceUnit}>{item.displayPrice}</Text>
                      {/* <Text style={styles.priceUnit}>¥</Text> */}
                      {/* <Text style={styles.priceText}>{item.price || 0}</Text> */}
                    </Flex>
                  </Flex>
                </Warp>
              </TouchableOpacity>
            ))}
          </View>
          {priceStepList.length ? (<CustomButton loading={loading} title={`${i18n.t("becameVip.immediately")} ${currentPrice.displayPrice}`} onPressOut={() => onPressOut(false)} />) : null}
          <Flex justify='center' align='center' style={{ marginVertical: adaptWidth(30) }}>
            <Text style={styles.agreementText}>{i18n.t("becameVip.iHaveAgreed")}</Text>
            <TouchableOpacity><Text style={styles.underlineText}>{i18n.t("becameVip.userAgreement")}</Text></TouchableOpacity>
            <Text style={styles.agreementText}>{i18n.t("becameVip.and")}</Text>
            <TouchableOpacity><Text style={styles.underlineText}>{i18n.t("becameVip.privacyPolicy")}</Text></TouchableOpacity>
          </Flex>
        </View>
      </Flex>
    </View>
  )
}

export default BecameVip