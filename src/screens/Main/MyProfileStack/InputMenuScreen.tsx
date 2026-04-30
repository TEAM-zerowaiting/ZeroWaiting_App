import React, { useReducer, useRef } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import MultiImagePicker from '../../../components/Images/MultiImagePicker';
import { Gray, PrimaryColor } from '../../../styles/colors/Primary';
import { TopButtons } from '../../../components/Buttons/TopButtons';
import { useNavigation } from '@react-navigation/native';
import { MyProfileStackParamList } from '../../../navigations/types';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaViewStyles } from '../../../styles/SafeAreaView';
import { MainButton } from '../../../components/Buttons/MainButton';
import { TextInputCustom } from '../../../components/Inputs/TextInputCustom';
import { FlexedTextInput } from '../../../components/Inputs/FlexedTextInput';
import { MenuItem } from '../../../type/inputInformationOfShopType';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { IIOS_FormReducer, initial_IIOS_State } from '../../../reducers/InputInformationOfShopReducer';

type InputMenuNavigationProps = NativeStackNavigationProp<MyProfileStackParamList, 'InputMenu'>;
type InputMenuProps = NativeStackScreenProps<MyProfileStackParamList, 'InputMenu'>;

export default function InputMenuScreen({}: InputMenuProps) {
  const navigation = useNavigation<InputMenuNavigationProps>();
  const [state, dispatch] = useReducer(IIOS_FormReducer, initial_IIOS_State);

  const scrollViewRef = useRef<ScrollView>(null);

  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressNext = () => {
    navigation.replace('InputMenu', { state : {} });
  };

  const addMenu = () => {
    if (state.menus.length >= 50) {
      Alert.alert('최대 50개까지 추가 가능합니다.');
      return;
    }
    dispatch({
      type: 'ADD_MENU',
      payload: { id: '', image: '', name: '', description: '', price: '' },
    });
  };

  const removeMenu = (index: number) => {
    dispatch({ type: 'REMOVE_MENU', payload: index });
  };

  const updateMenu = (index: number, field: keyof MenuItem, value: string) => {
    // state는 불변성이므로 직접 수정 불가 -> 새로운 배열 생성 필요
    dispatch({ type: 'UPDATE_MENU', payload: { index, field, value } });
  };

  const isFormComplete = () => {
    if (state.menus.length === 0) {return false;} // 메뉴 하나도 없으면 비활성화

    return state.menus.every(menu =>
      menu.image !== '' &&
      menu.name.trim() !== '' &&
      menu.description.trim() !== '' &&
      menu.price.trim() !== ''
    );
  };

  return (
    <>
      <TopButtons
        back={true}
        right={true}
        rightButtonText="등록" // 텍스트 및 검사 완료 되어야지만 넘어갈 수 있도록 수정해야 함.
        style={{
          rightButtonTextColor: isFormComplete() ? PrimaryColor.PRIMARY : Gray.GRAY3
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
      <ScrollView style={SafeAreaViewStyles.container} showsVerticalScrollIndicator={false}>
        {state.menus.map((menu, index) => (
          <View key={index} style={styles.menuBlock}>
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <MultiImagePicker
                maxImages={1} // 메뉴당 한 장
                onImagesSelected={(uris) => updateMenu(index, 'image', uris[0] || '')}
              />
              <TouchableOpacity onPress={() => removeMenu(index)}>
                <Ionicons name="close" size={30} color={Gray.GRAY4} />
              </TouchableOpacity>
            </View>
            <TextInputCustom
              placeholder="메뉴명"
              value={menu.name}
              newStyle={styles.input}
              maxLength={10}
              returnKeyType="next"
              onChangeText={(text) => updateMenu(index, 'name', text)}
            />
            <FlexedTextInput
              placeholder="메뉴 설명"
              value={menu.description}
              scrollViewRef={scrollViewRef}
              newStyle={styles.input}
              maxLength={100}
              returnKeyType="next"
              onChangeText={(text) => updateMenu(index, 'description', text)}
            />
            <TextInputCustom
              placeholder="가격"
              value={menu.price}
              newStyle={styles.input}
              maxLength={15}
              returnKeyType="next"
              onChangeText={(text) => updateMenu(index, 'price', text)}
            />
          </View>
        ))}

        <MainButton
          title="메뉴 추가"
          onPress={addMenu}
          icon={{
            name: 'add',
            size: 30,
            color: PrimaryColor.WHITE,
          }}/>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  menuBlock: {
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Gray.GRAY3,
    borderRadius: 10,
    padding: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: Gray.GRAY3,
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: PrimaryColor.PRIMARY,
    padding: 12,
    borderRadius: 8,
  },
  addButtonText: {
    color: PrimaryColor.WHITE,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});
