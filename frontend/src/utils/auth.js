import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'TECHSWAP_AUTH';

export const saveAuth = async (data) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
};

export const loadAuth = async () => {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
};

export const clearAuth = async () => {
  await AsyncStorage.removeItem(KEY);
};