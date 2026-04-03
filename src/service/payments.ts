// payments/PayProduct/

import { PayProduct } from "../model/PayProduct"
import { postData, postFromData } from "../utils/api"

// 获取支付列表
export const getPayProduct = () => {
  return postData<PayProduct>('/payments/PayProduct/', {})
}

// 谷歌支付 https://api.jsxcloud.com/api/payments/GooglePay/
export const GooglePay = (option: {
  productId: string,
  purchaseToken: string,
  ziId: string,
  price: string,
  currency: string,
  restore: boolean
}) => {
  const formData = new FormData();
  formData.append("productId", option.productId);
  formData.append("purchaseToken", option.purchaseToken);
  formData.append("ziId", option.ziId);
  formData.append("price", option.price);
  formData.append("currency", option.currency);
  formData.append("restore", option.restore);
  return postFromData('/payments/GooglePay/', formData)
}