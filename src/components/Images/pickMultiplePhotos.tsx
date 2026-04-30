import { launchImageLibrary, ImageLibraryOptions, Asset } from 'react-native-image-picker';

export const pickMultiplePhotos = async (selectionLimit = 0): Promise<string[]> => {
  return new Promise((resolve, reject) => {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      selectionLimit,  // 0은 무제한, 원하는 숫자 지정 가능
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
        resolve([]); // 취소 시 빈 배열 반환
      } else if (response.errorCode) {
        console.error('ImagePicker Error: ', response.errorMessage);
        reject(new Error(response.errorMessage));
      } else if (response.assets && response.assets.length > 0) {
        const uris = response.assets
          .map((asset: Asset) => asset.uri)
          .filter((uri): uri is string => !!uri);
        resolve(uris);
      } else {
        resolve([]);
      }
    });
  });
};
