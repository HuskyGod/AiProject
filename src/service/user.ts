import { User } from "../model/userInfo"
import { postFromData } from "../utils/api"

export const loginOrGetUseInfo = (option?: { openid: string, deviceName: string }) => {
  const formData = new FormData()
  if (option) {
    formData.append('openid', option.openid)
    formData.append('device_name', option.deviceName)
  }
  return postFromData<User>('/users/Login/', formData);
}