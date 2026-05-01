import * as Keychain from 'react-native-keychain';

// 저장
export async function saveCredential(type: string, value: string) : Promise<boolean> {
  if (!value) {
    console.error(`저장할 ${type} 값이 없습니다.`);
    return false;
  }
  try {
    const result = await Keychain.setGenericPassword('token_user', value, { service: type });
    console.log(result ? `${type} 저장 성공!` : `${type} 저장 실패`);
    return !!result;
  } catch (error) {
    console.error(`${type} 저장 중 에러 발생:`, error);
    return false;
  }
}

// 불러오기
export async function loadCredential(type: string) : Promise<string | null> {
  try {
    const credentials = await Keychain.getGenericPassword({service: type});
    if (!credentials) {
      console.log('No credentials stored');
      return null;
    }
    const value = credentials.password;
    console.log(`Value for type ${type}: ${value}`);
    return value;
  } catch (error) {
    console.log('Could not load credentials', error);
    return null;
  }
}

// 삭제
export async function resetCredential(type: string) : Promise<boolean> {
  if (!await Keychain.hasGenericPassword({service: type})) {
    return false;
  }
  try {
    const isSuccess = await Keychain.resetGenericPassword({service: type});
    console.log(isSuccess ? 'Credentials deleted' : 'Could not delete credentials');
    return isSuccess;
  } catch (error) {
    console.log('Could not delete credentials', error);
    return false;
  }
}
