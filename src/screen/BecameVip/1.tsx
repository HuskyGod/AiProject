import { Alert, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { ErrorCode, useIAP } from 'react-native-iap';

const TestBeCameVip = () => {
  const {connected, subscriptions, getActiveSubscriptions, fetchProducts, requestPurchase, finishTransaction} =
  useIAP({
    onPurchaseSuccess: async (purchase) => {
      // Validate on your server, then finish
      // await finishTransaction({purchase});
    },
    onPurchaseError: (error) => {
      // if (error.code !== ErrorCode.UserCancelled) {
      //   Alert.alert('Error', error.message);
      // }
    },
  });


  const getPriceStepList = async () => {
    // const result = await getPayProduct();
    // console.log(result.data);
    // setPayId(result.data.pay_product[0].pay_id!)
    const payId = 'f1_subscribe_week'
    // const intiBlb = await initConnection()
    console.log('intiBlb subs', payId, connected)
    // console.log('result.data.pay_product[0].pay_id!', result.data.pay_product[0].pay_id!)
    try {
      await fetchProducts({skus: ['vip-year-plan', "vip-month-plan", "vip-week-plan"], type: 'subs'});
      const data = await getActiveSubscriptions();
      console.log('data', data)
      // const data = await fetchProducts({skus: [payId], type: 'subs'});
      // const subscription = subscriptions[0];
      // const data = await requestPurchase({
      //   request: {
      //     apple: {sku: 'premium_monthly'},
      //     google: {
      //       skus: ['premium_monthly'],
      //       subscriptionOffers:
      //         subscription.subscriptionOfferDetailsAndroid?.map((offer) => ({
      //           sku: subscription.id,
      //           offerToken: offer.offerToken,
      //         })) || [],
      //     },
      //   },
      //   type: 'subs',
      // })
      console.log(data);
    } catch (error) {
      Alert.alert('Error');
      console.log(error);
    }
  }

  useEffect(() => {
    if (connected) {
      getPriceStepList()
    }
  }, [connected]);

  useEffect(() => console.log('subscriptions', subscriptions), [subscriptions])

  return (
    <View>
      <Text>{connected} TextBeCameVip</Text>
    </View>
  )
}

export default TestBeCameVip