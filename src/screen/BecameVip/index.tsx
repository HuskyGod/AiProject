import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { FC, useContext, useEffect, useMemo, useState } from 'react'
import styles from './style'
import { Flex, Toast } from '@ant-design/react-native';
import CustomButton from '../../component/Button';
import { adaptWidth } from '../../utils/responsive_utils';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { getPayProduct, GooglePay } from '../../service/payments';
import { Pay } from '../../model/PayProduct';
import getPaymentRequest from '../../utils/GooglePlay';
import UserContext from '../../context/userInfo';
import { PaymentRequest } from '@google/react-native-make-payment';
import { endConnection, ErrorCode, initConnection, purchaseUpdatedListener, useIAP } from 'react-native-iap';
import { i18n } from '../../utils/i18';

const BecameVip = () => {
  const navigation = useNavigation()
  const userInfo = useContext(UserContext)
  const [loading, setLoading] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState(0);
  const {connected, products, fetchProducts, requestPurchase, finishTransaction} =
  useIAP({
    onPurchaseSuccess: async (purchase) => {
      // Validate on your server, then finish
      await finishTransaction({purchase, isConsumable: true});
    },
    onPurchaseError: (error) => {
      if (error.code !== ErrorCode.UserCancelled) {
        Alert.alert('Error', error.message);
      }
    },
  });
  // const priceStepList = [
  //   { price: 4.88, title: '1天会员' },
  //   { price: 8.88, title: '3天会员' },
  //   { price: 88.88, title: '30会员' },
  //   { price: 365, title: '365会员' },
  // ]
  const [payId, setPayId] = useState<string>('');
  const [priceStepList, setPriceStepList] = useState<Pay[]>([])
  const list = [
    i18n.t("becameVip.desc_1"),
    i18n.t("becameVip.desc_2"),
    i18n.t("becameVip.desc_3"),
    i18n.t("becameVip.desc_4"),
    i18n.t("becameVip.desc_5")
  ];

  const getPriceStepList = async () => {
    // const result = await getPayProduct();
    // console.log(result.data);
    // setPayId(result.data.pay_product[0].pay_id!)
    const payId = 'f1_subscribe_week'
    // const intiBlb = await initConnection()
    console.log('intiBlb', connected)
    // console.log('result.data.pay_product[0].pay_id!', result.data.pay_product[0].pay_id!)
    try {
      const data = await fetchProducts({skus: [payId], type: 'subs'});
      // const data = await requestPurchase({
      //   request: {
      //     apple: {sku: 'product_id'},
      //     google: {skus: [payId]},
      //   },
      //   type: 'in-app',
      // });
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }

  const currentPrice = useMemo(() => {
    return priceStepList[selectedPrice] || {}
  }, [selectedPrice, priceStepList])

  useEffect(() => {
    // const purchaseUpdate = purchaseUpdatedListener((...arge) => {
    //   console.log('purchaseUpdate', arge);
    // })
    // return () => {
    //   purchaseUpdate.remove();
    //   endConnection()
    // };
    if (connected) {
      getPriceStepList()
    }
  }, [connected])

  useEffect(() => {
    console.log('products', products)
  }, [products])

  // 调用谷歌支付
  const onPressOut = async (repay: boolean) => {
    // if (loading) return false;
    // const [paymentRequest, priceOption] = await getPaymentRequest(userInfo, +currentPrice.price || 0)
    // paymentRequest
    //   .canMakePayment()
    //   .then((canMakePayment) => {
    //     if (canMakePayment) {
          // showPaymentForm(paymentRequest).then(async (res) => {
          //   setLoading(true)
          //   console.log(res);
          //   if (repay) Toast.loading('恢复购买中')
          //   return false;
          //   await GooglePay({
          //     // product_id: priceOption.product_id,
          //     // purchase_token: response.purchaseToken,
          //     // zi_id: response.orderId,
          //     price: `${currentPrice.price}`,
          //     currency: priceOption.total.amount.currency,
          //     restore: repay
          //   }).finally(() => {
          //     setLoading(false);
          //     Toast.removeAll();
          //   });
          //   setTimeout(() => {
          //     Toast.show('购买成功');
          //   });
          // });
      //   } else {
      //     Toast.show('Google Pay 不支持');
      //   }
      // })
      // .catch((error) => {
      //   console.log(`paymentRequest.canMakePayment() error: ${error}`);
      // });
  }

  useEffect(() => {
    // getPriceStepList()
    navigation.setOptions({
      rightIcon: (
        <TouchableOpacity onPress={() => onPressOut(true)}>
          <Flex align='center'>
            <View><Image source={require('../../assets/common/reload.png')} style={styles.reloadIcon} /></View>
            <Text style={styles.reloadText}>{i18n.t("becameVip.restorePurchase")}</Text>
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
          {priceStepList.length ? (<CustomButton loading={loading} title={`${i18n.t("becameVip.immediately")} ${currentPrice.price || 0}元`} onPressOut={() => onPressOut(false)} />) : null}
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