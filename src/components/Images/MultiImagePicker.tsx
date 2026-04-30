import React, { useState } from 'react';
import { ScrollView, Image, View, Dimensions } from 'react-native';
import { pickMultiplePhotos } from './pickMultiplePhotos';
import { IconButton } from '../Buttons/IconButton';

const screenWidth = Dimensions.get('window').width;
const width = (screenWidth - 16 * 2 - 20 * 5) / 3;

interface MultiImagePickerProps {
  maxImages?: number; // 최대 선택 개수
  onImagesSelected?: (uris: string[]) => void; // 부모로 이미지 URI 전달
}

export default function MultiImagePicker({
  maxImages,
  onImagesSelected,
}: MultiImagePickerProps) {
  const [photoUris, setPhotoUris] = useState<string[]>([]);

  const selectPhotos = async () => {
    try {
      const uris = await pickMultiplePhotos(maxImages);
      setPhotoUris(uris);
      if (onImagesSelected) {
        onImagesSelected(uris); // 부모로 전달
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View>
      <ScrollView
        horizontal
        style={{ marginTop: 10 }}
        showsHorizontalScrollIndicator={false}
      >
        <IconButton
          IconName="image-search"
          onPress={selectPhotos}
          editWidth={4 / 3}
          editHeight={4 / 3}
          iconSize={35}
        />
        {photoUris.map((uri, index) => (
          <Image
            key={index}
            source={{ uri }}
            style={{ width: width, height: width, marginLeft: 10, borderRadius: 20 }}
          />
        ))}
      </ScrollView>
    </View>
  );
}
