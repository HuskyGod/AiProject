import AsyncStorage from '@react-native-async-storage/async-storage';
export const getItem = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      console.log('读取的数据:', value);
      return value;
    }
  } catch (error) {
    console.error('读取数据时出错:', error);
  }
};

export const setItem = async (key: string, value: string | Object) => {
  try {
    if (typeof value === 'object') {
      value = JSON.stringify(value);
    }
    await AsyncStorage.setItem(key, value as string);
    console.log('数据已保存:', value);
  } catch (error) {
    console.error('保存数据时出错:', error);
  }
};

export const removeItem = async (key: string) => {
  AsyncStorage.removeItem(key);
}