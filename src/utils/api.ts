import { Toast } from "@ant-design/react-native";
import { getItem } from "./storage";

const fetchRequire = async (url: string, option: RequestInit) => {
  const token = await getItem('token');
  const header = {} as { ['jwt-token']: string };
  if (token) {
    header["jwt-token"] = `${token}`;
  }
  console.log(url, option, token)
  return fetch(`https://api.bin12.top/api${url}`, {
    ...option,
    headers: {
      ...header,
      ...option.headers,
      appid: 'com.face.wall.ai',
    }
  }).then((res) => {
    console.log('resInfo', res);
    return res.json()
  }).then((res) => {
    console.log('require success', url, res)
    if (res.err_no === 1003) {
      Toast.show(res.err_msg);
      return Promise.reject(res);
    }
    return Promise.resolve(res);
  }).catch((errorInfo) => {
    console.log('require error', url, errorInfo)
  })
}

export const postFromData = <T,>(url: string, formData: FormData) => {
  return fetchRequire(url, {
    method: 'POST',
    body: formData
  }) as Promise<{ data: T }>
}

export const postData = <T,>(url: string, body: Object) => {
  return fetchRequire(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  }) as Promise<{ data: T }>
}