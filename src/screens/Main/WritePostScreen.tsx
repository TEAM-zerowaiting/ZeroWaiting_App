import React, { useReducer, useRef, useState } from 'react';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text, TouchableOpacity, View } from 'react-native';
import { MainTabParamList } from '../../navigations/types';
import { TopButtons } from '../../components/buttons/TopButtons';
import { useNavigation } from '@react-navigation/native';
import { initial_WPI_State, WPI_FormReducer } from '../../reducers/WritePostInfoReducer';
import MultiImagePicker from '../../components/images/MultiImagePicker';
import { ScrollView } from 'react-native-gesture-handler';
import { FlexedTextInput } from '../../components/inputs/FlexedTextInput';
import { TextInputCustom } from '../../components/inputs/TextInputCustom';
import { InputTextMaxLength } from '../../values/Length';
import ReviewHeader from '../../components/headers/ReviewHeader';
import { SafeAreaHeaderView } from '../../components/headers/SafeAreaHeaderView';
import { Gray, PrimaryColor } from '../../styles/colors/Primary';
import { SafeAreaViewStyles } from '../../styles/SafeAreaView';
import { WritePageStyles } from '../../styles/WritePage';



type WritePostProps = NativeStackScreenProps<MainTabParamList, 'WritePost'>;
type WritePostNavigationProps = NativeStackNavigationProp<MainTabParamList, 'WritePost'>;

// prop 받아옴. true/false로 받아서 리뷰면 가게 창, 본인이 먹었던 정보들 싹 다 띄우고 등
function WritePostScreen({ route }: WritePostProps) {
  const { shopName, shopImages, rating, orderedMenus, review } = route.params;
  const navigation = useNavigation<WritePostNavigationProps>();
  const [state, dispatch] = useReducer(WPI_FormReducer, initial_WPI_State);
  const [tempKeyword, setTempKeyword] = useState('');

  const scrollViewRef = useRef<ScrollView>(null);

  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressNext = () => {
    navigation.replace('Posts');
  };

  const handleAddKeyword = (text: string) => {    if (!text.trim()) {return;}
    dispatch({ type: 'ADD_KEYWORD', payload: text });
    setTempKeyword('');
  };

  const handleRemoveKeyword = (index: number) => {
    dispatch({ type: 'REMOVE_KEYWORD', payload: index });
  };

  const isFormComplete = () => (
    state.images.length > 0 &&
    state.shop_name !== '' &&
    state.title !== '' &&
    state.text !== ''
  );

  // 등록할 때, 유저의 정보도 같이 올려야 함.

  return (
    <>
      <SafeAreaHeaderView white={true}/>
      <TopButtons
        back={true}
        right={true}
        rightButtonText="다음" // 텍스트 및 검사 완료 되어야지만 넘어갈 수 있도록 수정해야 함.
        style={{
          rightButtonTextColor: isFormComplete() ? PrimaryColor.PRIMARY : Gray.GRAY3,
        }}
        onPress={{
          back: onPressBack,
          right: () => {
            if (!isFormComplete()) {
              return;
            } else {
              onPressNext();
            }
          },
        }}
      />
      <ScrollView style={SafeAreaViewStyles.container}>
        <View style={WritePageStyles.container}>
        <Text style={WritePageStyles.title}>{review ? '리뷰 작성' : '게시글 작성'}</Text>
        <Text style={WritePageStyles.subTitle}>사진 선택</Text>
        <MultiImagePicker
          maxImages={10}
        />
        {review ?
          // 가게 정보 나타내는 컴포넌트
          // 가게 타이틀 사진, 가게명, 있어야 하고, 별점 등을 올려야 함.
          // 아래에 내가 먹은 메뉴나 머물렀던 정보들 모두 다 담고 있어야 함.
          // 이건 전역으로 하는게 나을 듯.
          //
          <ReviewHeader
            shopName={shopName}
            shopImages={shopImages}
            rating={rating}
            orderedMenus={orderedMenus}
          />
          : <>
            <Text style={WritePageStyles.subTitle}>가게명</Text>
            <TextInputCustom
              placeholder="가게명을 입력해주세요"
              value={state.shop_name}
              maxLength={InputTextMaxLength.shop_name}
              returnKeyType="next"
              onChangeText={(text) => dispatch({ type: 'SET_SHOP_NAME', payload: text })}
            />
          </>
        }

        <Text style={WritePageStyles.subTitle}>제목 / 설명</Text>
        <TextInputCustom
          placeholder="제목을 입력해주세요"
          value={state.title}
          maxLength={InputTextMaxLength.PostTitle}
          returnKeyType="next"
          onChangeText={(text) => dispatch({ type: 'SET_TITLE', payload: text })}
        />
        <FlexedTextInput
          placeholder="설명을 입력해주세요"
          value={state.text}
          scrollViewRef={scrollViewRef}
          maxLength={InputTextMaxLength.PostText}
          returnKeyType="next"
          onChangeText={(text) => dispatch({ type: 'SET_TEXT', payload: text })}
        />

        <Text style={WritePageStyles.subTitle}>키워드</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {state.keywords.map((kw, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => handleRemoveKeyword(idx)}
          >
            <Text>{kw} ✕</Text>
          </TouchableOpacity>
        ))}
        </View>
        <TextInputCustom
          placeholder="키워드를 입력하세요"
          value={tempKeyword}
          onChangeText={setTempKeyword}
          onSubmitEditing={handleAddKeyword}
          returnKeyType="done"
          maxLength={InputTextMaxLength.keyword}
        />
        </View>
      </ScrollView>
    </>
  );
}

export default WritePostScreen;
