import AsyncStorage from '@react-native-async-storage/async-storage';

export async function storeData(key: string, value: string) : Promise<boolean> {
  try {
    await AsyncStorage.setItem(key, value);
    return true;
  } catch (e) {
    return false;
  }
}

export async function getData(key: string) : Promise<string | null> {
  try {
    return await AsyncStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

export async function markIntroPassed() : Promise<boolean> {
  return await storeData('introPassed', ' ');
}

export async function isIntroPassed() : Promise<boolean> {
  return !!await getData('introPassed');
}
