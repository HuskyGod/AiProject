import { User } from "../model/userInfo"
import { postFromData } from "../utils/api"

export const login = (option: { openid: string, deviceName: string }) => {
  const formData = new FormData()
  formData.append('openid', option.openid)
  formData.append('device_name', option.deviceName)
  return postFromData<User>('/users/Login/', formData);
}