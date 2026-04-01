import { Toast } from "@ant-design/react-native";
import { getItem } from "./storage";
import DeviceInfo from "react-native-device-info";
import RNFetchBlob from "rn-fetch-blob";

const fetchRequire = async (url: string, option: RequestInit) => {
  const token = await getItem('token');
  const languageTag = await getItem('languageTag');
  const appid = await DeviceInfo.getBundleId()
  const header = {} as { ['appid']: string, ['jwt-token']: string, ['Accept-Language']: string };
  if (token) {
    header["jwt-token"] = `${token}`;
  }
  if (languageTag) {
    // header["Accept-Language"] = `${languageTag}`;
    header["Accept-Language"] = `zh-CN`;
  }
  if (appid) {
    header["appid"] = `${appid}`;
  }
  console.log(url, option, header)
  return fetch(`https://api.bin12.top/api${url}`, {
    ...option,
    headers: {
      ...header,
      ...option.headers,
      // appid: 'com.face.wall.ai',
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
    body: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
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

export const postBlob = async <T,>(url: string, data: Array<{ name: string, filename: string, data: string, type: string }[]>) => {
  const token = await getItem('token');
  const languageTag = await getItem('languageTag');
  const appid = await DeviceInfo.getBundleId()
  const header = {} as { ['appid']: string, ['jwt-token']: string, ['Accept-Language']: string };
  if (token) {
    header["jwt-token"] = `${token}`;
  }
  if (languageTag) {
    // header["Accept-Language"] = `${languageTag}`;
    header["Accept-Language"] = `zh-CN`;
  }
  if (appid) {
    header["appid"] = `${appid}`;
  }
  console.log('header', header);
  return RNFetchBlob.config({
    fileCache: true,
  }).fetch("POST", `https://api.bin12.top/api${url}`, {
    "Content-Type": "multipart/form-data",
    ...header
  }, data).then(res => {
    // return JSON.parse(res.text() as string)
    const json = res.json();
    if (json['_j'] && !json['_j']['_j']) {
      return json['_j'];
    }
    if (json['_j'] && json['_j']['_j']) {
      return json['_j']['_j'];
    } 
    return json;
  }).then(res => {
    if (res.err_no === 1003) {
      Toast.show(res.err_msg);
      return Promise.reject(res);
    }
    return Promise.resolve(res);
  }).catch((error) => {
    console.log(error);
  })
}

export const getData = <T,>(url: string, body: any) => {
  const params = new URLSearchParams(body)
  return fetchRequire(`${url}?${params.toString()}`, {
    method: 'GET',
    // body: JSON.stringify(body),
  }) as Promise<{ data: T }>
}