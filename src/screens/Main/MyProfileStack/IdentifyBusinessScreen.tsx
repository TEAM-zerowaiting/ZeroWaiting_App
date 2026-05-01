import React, { useReducer, useState } from 'react';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { MyProfileStackParamList } from '../../../navigations/types';
import { IB_FormReducer, initial_IB_State } from '../../../reducers/identifyBusinessReducer';
import { TextInputStyle } from '../../../styles/TextInput';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';
import { PrimaryColor } from '../../../styles/colors/Primary';
import { Asset, launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { MainButton } from '../../../components/buttons/MainButton';
import { TopButtons } from '../../../components/buttons/TopButtons';
import { useNavigation } from '@react-navigation/native';

type IdentifyBusinessProps = NativeStackScreenProps<MyProfileStackParamList, 'IdentifyBusiness'>;
type IdentifyBusinessNavigationProps = NativeStackNavigationProp<MyProfileStackParamList, 'IdentifyBusiness'>;

function IdentifyBusinessScreen({}: IdentifyBusinessProps) {
  const navigation = useNavigation<IdentifyBusinessNavigationProps>();
  const [state, dispatch] = useReducer(IB_FormReducer, initial_IB_State);
  const [photo, setPhoto] = useState<Asset | null>(null);

  const verifyBusinessNumber = async (businessNumber: string) => {
    try {
      const response = await fetch(
        'https://api.odcloud.kr/api/nts-businessman/v1/status?serviceKey=YOUR_API_KEY',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ b_no: [businessNumber] }),
        }
      );

      const data = await response.json();

      if (data?.data?.length > 0) {
        const info = data.data[0];
        if (info.b_stt === '계속사업자') {
          return { valid: true, name: info.tax_type };
        }
      }

      return { valid: false };
    } catch (error) {
      console.error(error);
      return { valid: false };
    }
  };

  const analyzeImage = async (base64Image: string) => {
    const apiKey = 'YOUR_GOOGLE_VISION_API_KEY';
    const response = await fetch(
      `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          requests: [
            {
              image: { content: base64Image }, // base64로 변환된 이미지
              features: [{ type: 'TEXT_DETECTION' }],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    return data.responses[0].textAnnotations || [];
  };
  /*
   사용자가 입력한 사업자 등록증 번호랑
   analyzeImage에서 추출한 번호랑 일치하는지도 확인
   그리고 계속사업자인지도 확인.
  */

   const handleSelectImage = () => {
    Alert.alert('사진 선택', '이미지를 가져올 방법을 선택하세요', [
      {
        text: '카메라로 촬영',
        onPress: () => {
          launchCamera({ mediaType: 'photo', includeBase64: true }, (response) => {
            if (response.assets && response.assets.length > 0) {
              setPhoto(response.assets[0]);
            }
          });
        },
      },
      {
        text: '앨범에서 선택',
        onPress: () => {
          launchImageLibrary({ mediaType: 'photo', includeBase64: true }, (response) => {
            if (response.assets && response.assets.length > 0) {
              setPhoto(response.assets[0]);
            }
          });
        },
      },
      { text: '취소', style: 'cancel' },
    ]);
  };

  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressNext = () => {
    navigation.navigate('InputInformationOfShop');
  };


  return (
    <>
      <TopButtons
        back={true}
        right={true}
        rightButtonText="다음" // 텍스트 및 검사 완료 되어야지만 넘어갈 수 있도록 수정해야 함.
        onPress={{
          back: onPressBack,
          right: onPressNext,
        }}
      />
      <ScrollView style={SafeAreaViewStyles.container}>
        <View style={styles.container}>
          <Text style={styles.title}>사업자 인증</Text>

          <View style={styles.business_number_container}>
            <TextInput
              style={TextInputStyle.TextInput}
              placeholder="사업자등록번호 입력"
              value={state.business_number}
              onChangeText={(text) => dispatch({ type: 'SET_BUSINESS_NUMBER', payload: text.replace(/[^0-9]/g, '') })}
              keyboardType="numeric"
              maxLength={10}
            />
            <TouchableOpacity style={styles.business_number_absoluteButton}>
              <Text style={styles.business_number_buttonText}>사업자번호 확인</Text>
            </TouchableOpacity>
          </View>


          <TextInput
            style={TextInputStyle.TextInput}
            placeholder="상호명 입력"
            value={state.shop_name}
            onChangeText={(text) => dispatch({ type: 'SET_SHOP_NAME', payload: text })}
          />

          <TextInput
            style={TextInputStyle.TextInput}
            placeholder="대표자 이름 입력"
            value={state.exponent}
            onChangeText={(text) => dispatch({ type: 'SET_EXPONENT', payload: text })}
          />

          <MainButton title="사진 선택" style={{marginTop: 10}} onPress={handleSelectImage}/>

          {photo && (
            <Image
              source={{ uri: photo.uri }}
              style={styles.preview}
              resizeMode="cover"
            />
          )}
        </View>
      </ScrollView>
    </>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 32,
    paddingVertical: 16,
    backgroundColor: PrimaryColor.WHITE,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  business_number_container: {
    position: 'relative',
    width: '100%',
  },
  business_number_absoluteButton: {
    position: 'absolute',
    right: 6,
    top: 6.5,
    backgroundColor: PrimaryColor.PRIMARY,
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderRadius: 15,
  },
  business_number_buttonText: {
    color: PrimaryColor.WHITE,
    fontWeight: 'bold',
  },
  preview: {
    width: 200,
    height: 200,
    marginTop: 20,
    borderRadius: 10,
  },
});

export default IdentifyBusinessScreen;
