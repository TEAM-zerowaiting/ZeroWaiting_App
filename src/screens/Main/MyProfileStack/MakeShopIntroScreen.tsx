import React from 'react';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Dimensions, Image, ImageSourcePropType, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MyProfileStackParamList } from '../../../navigations/types';
import { Gray } from '../../../styles/colors/Primary';
import { TopButtons } from '../../../components/buttons/TopButtons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';


const screenWidth = Dimensions.get('window').width;
const source: ImageSourcePropType = require('../../../../assets/photos/shop_example.png');
const { width, height } = Image.resolveAssetSource(source);
const aspectRatio = height / width;

type MakeShopIntroNavigationProps = NativeStackNavigationProp<MyProfileStackParamList, 'MakeShopIntro'>;
type MakeShopIntroProps = NativeStackScreenProps<MyProfileStackParamList, 'MakeShopIntro'>;

function MakeShopIntroScreen({}: MakeShopIntroProps) {
  const navigation = useNavigation<MakeShopIntroNavigationProps>();

  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressNext = () => {
    navigation.navigate('IdentifyBusiness');
  };
  return (
    <>
      <TopButtons
        back={true}
        right={true}
        rightButtonText="다음"
        onPress={{
          back: onPressBack,
          right: onPressNext,
        }}
      />
      <ScrollView style={SafeAreaViewStyles.container}>
        <View style={styles.block}>
          <View style={styles.title_block}>
            <Text style={styles.title}>여러분의 가게를 등록해보세요!</Text>
            <Text style={styles.text}>“간단한 3단계로 내 가게 등록 완료”</Text>
          </View>
          <View style={styles.text_block}>
            <Text style={styles.title}>가게 등록 시 얻는 혜택</Text>
            <Text style={styles.text}>  1. 고객 관리: 고객 예약, 리뷰 관리 가능</Text>
            <Text style={styles.text}>  2. 매출 분석: 일간/주간 매출 통계</Text>
            <Text style={styles.text}>  3. 노출 효과: 앱 내에서 가게 검색 가능</Text>
            <Text style={styles.text}>  4. 프로모션 지원: 할인 쿠폰, 광고 기능</Text>
          </View>
          <View style={styles.text_block}>
            <Text style={styles.title}>등록 절차</Text>
            <Text style={styles.text}>  1단계: 사업자 인증</Text>
            <Text style={styles.text}>  2단계: 가게 정보 입력</Text>
            <Text style={styles.text}>  3단계: 등록 완료</Text>
          </View>
          <View style={styles.after_upload_shop_block}>
            <Text style={styles.title}>등록 후 가게 예시</Text>
          </View>

          <Image
            source={require('../../../../assets/photos/shop_example.png')} // 로컬 이미지
            style={styles.imageStyle}
            resizeMode="cover"
          />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  block: {
    paddingHorizontal: 32,
  },
  title_block: {
    marginBottom: 40,
  },
  text_block: {
    marginBottom: 32,
  },
  after_upload_shop_block: {
    paddingVertical: 32,
    borderTopWidth: 1,
    borderColor: Gray.GRAY4,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 6,
  },
  text: {
    fontSize: 16,
    marginBottom: 6,
  },
  imageStyle: {
    width: screenWidth - 2 * 32,
    height: (screenWidth - 2 * 32) * aspectRatio,
    borderRadius: 8,
    marginBottom: 96,
  },
});

export default MakeShopIntroScreen;
