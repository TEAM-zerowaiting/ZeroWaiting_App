import React, { useEffect, useReducer, useRef, useState } from 'react';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { MyProfileStackParamList } from '../../../navigations/types';
import { useNavigation } from '@react-navigation/native';
import { IIOS_FormReducer, initial_IIOS_State } from '../../../reducers/InputInformationOfShopReducer';
import { TopButtons } from '../../../components/buttons/TopButtons';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';
import { Gray, PrimaryColor } from '../../../styles/colors/Primary';
import { FlexedTextInput } from '../../../components/inputs/FlexedTextInput';
import { TextInputCustom } from '../../../components/inputs/TextInputCustom';
import { IconButton } from '../../../components/buttons/IconButton';
import { Modalize } from 'react-native-modalize';
import DateTimePicker from '@react-native-community/datetimepicker';
import { MainButton } from '../../../components/buttons/MainButton';
import { ShopFacility } from '../../../type/inputInformationOfShopType';
import MultiImagePicker from '../../../components/images/MultiImagePicker';
import { amenities, categories, days } from '../../../values/shop_info';
import { isAllTimeMidnight } from '../../../hooks/time/TimeCheck';
import { WritePageStyles } from '../../../styles/WritePage';
import { InputTextMaxLength } from '../../../values/Length';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';



type InputInformationOfShopNavigationProps = NativeStackNavigationProp<MyProfileStackParamList,'InputInformationOfShop'>;
type InputInformationOfShopProps = NativeStackScreenProps<MyProfileStackParamList, 'InputInformationOfShop'>;

function InputInformationOfShopScreen({}: InputInformationOfShopProps) {
  const navigation = useNavigation<InputInformationOfShopNavigationProps>();
  const scrollViewRef = useRef<ScrollView>(null);
  const modalizeRef = useRef<Modalize>(null);

  const [tempKeyword, setTempKeyword] = useState('');
  const [state, dispatch] = useReducer(IIOS_FormReducer, initial_IIOS_State);
  const [activeModal, setActiveModal] = useState<'category' | 'amenities' | null>(null);

  const onModalOpen = (categoryOrAmenities: 'category' | 'amenities') => {
    setActiveModal(categoryOrAmenities);
    modalizeRef.current?.open();
  };

  useEffect(() => {
    if (activeModal) {
      modalizeRef.current?.open();
    }
  }, [activeModal]);

  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressNext = () => {
    navigation.navigate('InputMenu', {state : {}});
  };

  // 아래 두개도 전역으로
  const handleAddKeyword = (text: string) => {    if (!text.trim()) {return;}
    dispatch({ type: 'ADD_KEYWORD', payload: text });
    setTempKeyword('');
  };

  const handleRemoveKeyword = (index: number) => {
    dispatch({ type: 'REMOVE_KEYWORD', payload: index });
  };

  // 아래 두개는 전역으로 바꿔야 함.
  const searchAddress = () => {

  };

  const [businessShow, setBusinessShow] = useState<boolean[][]>(
    Array.from({ length: 7 }, () => [false, false])
  );
  const [breakShow, setBreakShow] = useState<boolean[][]>(
    Array.from({ length: 7 }, () => [false, false])
  );

  function updateTimeScrollShow(dayIndex: number, startOrEndIndex: number, business: boolean) {
    const setter = business ? setBusinessShow : setBreakShow;

    setter(prev => {
      // 현재 클릭한 위치의 현재 값 가져오기
      const currentValue = prev[dayIndex][startOrEndIndex];

      if (currentValue) {
        // 이미 true면 모두 false로 바꿈 (토글 off)
        return prev.map(innerArr => innerArr.map(() => false));
      } else {
        // false면 기존 로직대로 해당 위치만 true, 나머지 false
        const newShow = prev.map(innerArr => innerArr.map(() => false));
        newShow[dayIndex][startOrEndIndex] = true;
        return newShow;
      }
    });
  }

  const handleTimeChange = (
    event: any,
    selectedDate: Date | undefined,
    dayIndex: number,
    business: boolean,
    start: number,
    isHoliday?: boolean,
  ) => {
    if (Platform.OS === 'android') {
      updateTimeScrollShow(dayIndex, start, business);
    }
    let timeToSet = selectedDate;

    if (isHoliday) {
      const zereTime = new Date();
      zereTime.setHours(0,0,0,0);
      timeToSet = zereTime;
    }
    if (timeToSet) {
      dispatch({
        type: business ? 'BUSINESS_TIME' : 'BREAK_TIME',
        payload: {
          dayIndex: dayIndex,
          timeType: start === 0 ? 'start' : 'end',
          time: timeToSet, // <- Date 객체
        },
      });
    }
  };

  // global
  const formatTime = (date: any) => {
    const h = date.getHours().toString().padStart(2, '0');
    const m = date.getMinutes().toString().padStart(2, '0');
    return `${h}:${m}`;
  };

  const renderShopCategoryItem = ({ item }: { item: string }) => (
    <TouchableOpacity
      onPress={() => dispatch({ type: 'SET_CATEGORY', payload: item })}
      style={[
        WritePageStyles.button,
          {
            backgroundColor: state.shop_category === item ? PrimaryColor.PRIMARY : Gray.GRAY1,
          },
      ]}
    >
      <Text style={[WritePageStyles.buttonText,
        {
          color: state.shop_category === item ? PrimaryColor.WHITE : PrimaryColor.BLACK,
          fontWeight: state.shop_category === item ? 'bold' : 'normal',
        }
      ]}>
        {item}
      </Text>
    </TouchableOpacity>
  );
  const renderAmenitiesItem = ({ item }: { item: keyof ShopFacility }) => (
    <TouchableOpacity
      onPress={() =>
        dispatch({
          type: 'SET_FACILITY',
          payload: {
            key: item,
            value: !state.facility[item],
          },
        })}
      style={[
        WritePageStyles.button,
          {
            backgroundColor: state.facility[item] === true ? PrimaryColor.PRIMARY : Gray.GRAY1,
          },
      ]}
    >
      <Text style={[WritePageStyles.buttonText,
        {
          color: state.facility[item] === true ? PrimaryColor.WHITE : PrimaryColor.BLACK,
          fontWeight: state.facility[item] === true ? 'bold' : 'normal',
        },
      ]}>
        {item}
      </Text>
    </TouchableOpacity>
  );

  const isFormComplete = () => (
    state.shop_images.length > 0 &&
    state.shop_name !== '' &&
    state.shop_information !== '' &&
    state.shop_category !== '' &&
    state.location_explanation !== '' &&
    !isAllTimeMidnight(state.business_time)
  );

  return (
    <>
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
      {activeModal === 'category' &&
        <Modalize
          ref={modalizeRef}
          flatListProps={{
            data: categories,
            keyExtractor: (item) => item,
            renderItem: renderShopCategoryItem,
            numColumns: 2,
            showsVerticalScrollIndicator: false,
            contentContainerStyle: [WritePageStyles.container, { paddingBottom: 150 }],
          }}
          snapPoint={500} // 스크롤 가능한 내용일 경우 최소 높이
          adjustToContentHeight={false}
        />}
      {activeModal === 'amenities' &&
        <Modalize
          ref={modalizeRef}
          flatListProps={{
            data: amenities,
            keyExtractor: (item) => item,
            renderItem: renderAmenitiesItem,
            numColumns: 2,
            showsVerticalScrollIndicator: false,
            contentContainerStyle: [WritePageStyles.container, { paddingBottom: 150 }],
          }}
          snapPoint={500} // 스크롤 가능한 내용일 경우 최소 높이
          adjustToContentHeight={false}
        />}

        <KeyboardAwareScrollView
          style={SafeAreaViewStyles.container}
          enableOnAndroid={true}          // 안드로이드에서도 동작
          keyboardOpeningTime={0}         // iOS에서 키보드 애니메이션과 동기화
          extraScrollHeight={50}          // 키보드 위에 여유 공간
          enableAutomaticScroll={true}    // TextInput 선택 시 자동 스크롤
        >
          <View style={WritePageStyles.container}>
          <Text style={WritePageStyles.title}>가게 정보 입력</Text>
          <Text style={WritePageStyles.subTitle}>사진 선택</Text>
          <MultiImagePicker
            maxImages={10}
          />
          <Text style={WritePageStyles.subTitle}>가게명</Text>
          <FlexedTextInput
            placeholder="가게 이름"
            value={state.shop_name}
            scrollViewRef={scrollViewRef}
            maxLength={InputTextMaxLength.shop_name}
            returnKeyType="next"
            onChangeText={(text) => dispatch({ type: 'SET_SHOP_NAME', payload: text })}
          />
          <FlexedTextInput
            placeholder="가게를 설명해주세요"
            value={state.shop_information}
            scrollViewRef={scrollViewRef}
            maxLength={InputTextMaxLength.shop_information}
            returnKeyType="done"
            onChangeText={(text) => dispatch({ type: 'SET_SHOP_INFORMATION', payload: text })}
          />

          <Text style={WritePageStyles.subTitle}>카테고리 선택</Text>
          <View style={{flexDirection: 'row'}}>
            {state.shop_category === '' ?
            <IconButton
              IconName="silverware-fork-knife"
              onPress={() => {onModalOpen('category');}}
              editWidth={4 / 3}
              editHeight={4 / 3}
              iconSize={35}
            /> :
            <IconButton
            title={state.shop_category}
            onPress={() => {onModalOpen('category');}}
            editWidth={4 / 3}
            editHeight={4 / 3}
            iconSize={35}
          />}
          </View>



          <Text style={WritePageStyles.subTitle}>주소</Text>
          <IconButton
            IconName="map-marker"
            onPress={searchAddress}
            title="주소 검색"
            editWidth={4 / 3}
            editHeight={4 / 3}
            iconSize={35}
          />
          <FlexedTextInput
            placeholder="위치 상세 설명 (예: 역삼역 2번 출구 맞은 편 2층)"
            value={state.location_explanation}
            scrollViewRef={scrollViewRef}
            maxLength={InputTextMaxLength.location_explanation}
            returnKeyType="next"
            onChangeText={(text) => dispatch({ type: 'SET_LOCATION_EXPLANATION', payload: text })}
          />

          <Text style={WritePageStyles.subTitle}>전화번호</Text>
          <TextInputCustom
            placeholder="가게 전화번호를 알려주세요"
            value={state.phone_number}
            maxLength={InputTextMaxLength.phone_number}
            returnKeyType="next"
            onChangeText={(text) => dispatch({ type: 'SET_PHONE_NUMBER', payload: text })}
          />


          <Text style={WritePageStyles.subTitle}>영업시간</Text>
          {[...Array(7)].map((_, dayIndex) => (
            <View key={dayIndex}>
            <View
             style={WritePageStyles.timeButtonContainer}
            >
              <Text style={{color: Gray.GRAY4}}>{days[dayIndex]}</Text>
              <TouchableOpacity
                style={WritePageStyles.timeButton}
                onPress={() => updateTimeScrollShow(dayIndex, 0, true)}
              >
                <Text>{`시작 ${formatTime(state.business_time[dayIndex][0])}`}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={WritePageStyles.timeButton}
                onPress={() => updateTimeScrollShow(dayIndex, 1, true)}
              >
                <Text>{`종료 ${formatTime(state.business_time[dayIndex][1])}`}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={WritePageStyles.timeButton}
                onPress={() => {
                  handleTimeChange(null, undefined, dayIndex, true, 0, true);
                  handleTimeChange(null, undefined, dayIndex, true, 1, true);
                }}
              >
                <Text>휴무</Text>
              </TouchableOpacity>
            </View>

            {/* start */}
              {businessShow[dayIndex][0] &&
                <DateTimePicker
                  value={state.business_time[dayIndex]?.[0]}
                  mode="time"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  is24Hour={true}
                  onChange={(event, date) =>
                    handleTimeChange(event, date, dayIndex, true, 0)
                  }
                />
              }
              {businessShow[dayIndex][1] &&
                <DateTimePicker
                  value={state.business_time[dayIndex]?.[0]}
                  mode="time"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  is24Hour={true}
                  onChange={(event, date) =>
                    handleTimeChange(event, date, dayIndex, true, 1)
                  }
                />
              }
            </View>
          ))}

          <Text style={WritePageStyles.subTitle}>브레이크 타임</Text>
          {[...Array(7)].map((_, dayIndex) => (
          // eslint-disable-next-line react-native/no-inline-styles
            <View key={dayIndex}>
            <View
             style={WritePageStyles.timeButtonContainer}
            >
              <Text style={{color: Gray.GRAY4}}>{days[dayIndex]}</Text>
              <TouchableOpacity
                style={WritePageStyles.timeButton}
                onPress={() => updateTimeScrollShow(dayIndex, 0, false)}
              >
                <Text>{`시작 ${formatTime(state.break_time[dayIndex][0])}`}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={WritePageStyles.timeButton}
                onPress={() => updateTimeScrollShow(dayIndex, 1, false)}
              >
                <Text>{`종료 ${formatTime(state.break_time[dayIndex][1])}`}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={WritePageStyles.timeButton}
                onPress={() => {
                  handleTimeChange(null, undefined, dayIndex, false, 0, true);
                  handleTimeChange(null, undefined, dayIndex, false, 1, true);
                }}
              >
                <Text>없음</Text>
              </TouchableOpacity>
            </View>

            {/* start */}
              {breakShow[dayIndex][0] &&
                <>
                  <DateTimePicker
                    value={state.break_time[dayIndex]?.[0]}
                    mode="time"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    is24Hour={true}
                    onChange={(event, date) =>
                      handleTimeChange(event, date, dayIndex, false, 0)
                    }
                  />
                  <MainButton
                    title="닫기"
                    style={{
                      backgroundColor: Gray.GRAY5}}
                    onPress={() => updateTimeScrollShow(dayIndex, 0, false)}
                  />
                </>
              }
              {breakShow[dayIndex][1] &&
              <>
                <DateTimePicker
                  value={state.break_time[dayIndex]?.[0]}
                  mode="time"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  is24Hour={true}
                  onChange={(event, date) =>
                    handleTimeChange(event, date, dayIndex, false, 1)
                  }
                />
                <MainButton
                  title="닫기"
                  style={{
                    backgroundColor: Gray.GRAY5}}
                  onPress={() => updateTimeScrollShow(dayIndex, 1, false)}
                />
              </>}
            </View>
          ))}

          <Text style={WritePageStyles.subTitle}>정기휴일</Text>
          {/* 기타 입력 시 */}
          <FlexedTextInput
            placeholder="정기휴일을 입력해주세요 (예: 추석 당일)"
            value={state.regular_holiday}
            scrollViewRef={scrollViewRef}
            maxLength={InputTextMaxLength.time_attack_event}
            returnKeyType="next"
            onChangeText={(text) => dispatch({ type: 'REGULAR_HOLIDAY', payload: text })}
          />
          <Text style={WritePageStyles.subTitle}>이벤트 & 혜택</Text>
          <FlexedTextInput
            placeholder="타임어택 이벤트"
            value={state.time_attack_event}
            scrollViewRef={scrollViewRef}
            maxLength={InputTextMaxLength.time_attack_event}
            returnKeyType="next"
            onChangeText={(text) => dispatch({ type: 'SET_TIME_ATTACK_EVENT', payload: text })}
          />

          <Text style={WritePageStyles.subTitle}>편의시설</Text>
          <IconButton
            IconName="car"
            title="선택하기"
            onPress={() => {onModalOpen('amenities');}}
            editWidth={4 / 3}
            editHeight={4 / 3}
            iconSize={35}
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

          <Text style={WritePageStyles.subTitle}>안내사항</Text>
          <FlexedTextInput
            placeholder="안내사항을 입력해주세요"
            value={state.guide}
            scrollViewRef={scrollViewRef}
            maxLength={InputTextMaxLength.time_attack_event}
            returnKeyType="next"
            onChangeText={(text) => dispatch({ type: 'SET_GUIDE', payload: text })}
          />

          <Text style={WritePageStyles.subTitle}>홈페이지</Text>
          <FlexedTextInput
            placeholder="홈페이지 주소를 입력해주세요"
            value={state.homepage}
            scrollViewRef={scrollViewRef}
            maxLength={InputTextMaxLength.time_attack_event}
            returnKeyType="next"
            onChangeText={(text) => dispatch({ type: 'SET_HOMEPAGE', payload: text })}
          />
          </View>
        </KeyboardAwareScrollView>
    </>
  );
}

export default InputInformationOfShopScreen;
