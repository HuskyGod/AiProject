import { Alert, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { ErrorCode, useIAP } from 'react-native-iap';
import { getPayProduct } from '../../service/payments';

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
    const result = await getPayProduct();
    setPayId(result.data.pay_product[0].pay_id!)
    const payId = 'f1_subscribe_week'
    console.log('intiBlb subs', payId, connected)
    try {
      const data = await fetchProducts({skus: [payId], type: 'subs'});
      console.log('data', data);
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