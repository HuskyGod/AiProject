// payments/PayProduct/

import { PayProduct } from "../model/PayProduct"
import { postData } from "../utils/api"

// 获取支付列表
export const getPayProduct = () => {
  return postData<PayProduct>('/payments/PayProduct/', {})
}
