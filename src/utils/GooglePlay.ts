import { GOOGLE_PAY_PMI, GooglePayPaymentData, PaymentRequest, W3CGooglePayPaymentMethod } from "@google/react-native-make-payment";
import { User } from "../model/userInfo";
import DeviceInfo from "react-native-device-info";

const getPaymentRequest = async (userInfo: User, price: number) => {
  const appid = await DeviceInfo.getBundleId()
  const paymentDetails = {
    total: {
      amount: {
        currency: 'USD',
        value: `${price}`,
      },
    },
  };
  const googlePayRequest: GooglePayPaymentData = {
    apiVersion: 2,
    apiVersionMinor: 0,
    allowedPaymentMethods: [
      {
        type: 'CARD',
        parameters: {
          allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
          allowedCardNetworks: [
            'AMEX',
            'DISCOVER',
            'INTERAC',
            'JCB',
            'MASTERCARD',
            'VISA',
          ],
        },
        tokenizationSpecification: {
          type: 'PAYMENT_GATEWAY',
          parameters: {
            gateway: 'adyen',
            gatewayMerchantId: '<PSP merchant ID>',
          },
        },
      },
    ],
    merchantInfo: {
      merchantName: userInfo.uid!,
      merchantId: userInfo.uid!,
      softwareInfo: {
        id: appid,
        version: '1.0.0',
      },
    },
    transactionInfo: {
      totalPriceStatus: 'FINAL',
      totalPrice: paymentDetails.total.amount.value,
      currencyCode: paymentDetails.total.amount.currency,
      countryCode: 'US',
    },
  };
  const paymentMethods: W3CGooglePayPaymentMethod[] = [
    {
      supportedMethods: GOOGLE_PAY_PMI,
      data: googlePayRequest,
    },
  ];
  const paymentRequest = new PaymentRequest(paymentMethods, paymentDetails);
  return [paymentRequest, paymentDetails] as [typeof paymentRequest, typeof paymentDetails];
};

export default getPaymentRequest