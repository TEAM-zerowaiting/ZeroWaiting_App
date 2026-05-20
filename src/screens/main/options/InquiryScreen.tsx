import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Image, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary } from 'react-native-image-picker';
import { OptionStackParamList } from '../../../../navigations/types';
import { OptionStackNavigationScreenParams } from '../../../../navigations/NavigationParams';

type InquiryScreenRouteProp = RouteProp<OptionStackParamList, 'Inquiry'>;

function InquiryScreen() {
  const navigation = useNavigation<OptionStackNavigationScreenParams>();
  const { params } = useRoute<InquiryScreenRouteProp>();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [images, setImages] = useState<string[]>([]);

  const handleAddImage = () => {
    launchImageLibrary(
      { mediaType: 'photo', selectionLimit: 10 - images.length },
      (response) => {
        if (response.didCancel || response.errorCode) return;
        const uris = (response.assets ?? [])
          .map(a => a.uri)
          .filter((uri): uri is string => !!uri);
        setImages(prev => [...prev, ...uris].slice(0, 10));
      }
    );
  };

  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert('제목을 입력해주세요.');
      return;
    }
    if (!content.trim()) {
      Alert.alert('내용을 입력해주세요.');
      return;
    }
    // TODO: API 호출
    Alert.alert('등록되었습니다.', '문의가 접수되었습니다.', [
      { text: '확인', onPress: () => navigation.goBack() },
    ]);
  };

  const isSubmitEnabled = title.trim().length > 0 && content.trim().length > 0;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {params.type === 'improvement' ? '개선 문의' : '1:1 문의'}
        </Text>
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={!isSubmitEnabled}
          hitSlop={8}
        >
          <Text style={[styles.submitText, !isSubmitEnabled && styles.submitTextDisabled]}>
            등록
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* 제목 */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>제목</Text>
          <TextInput
            style={styles.titleInput}
            placeholder="제목을 입력해주세요"
            placeholderTextColor="#AAAAAA"
            value={title}
            onChangeText={setTitle}
            maxLength={100}
            returnKeyType="next"
          />
          <Text style={styles.charCount}>{title.length}/100</Text>
        </View>

        <View style={styles.divider} />

        {/* 내용 */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>내용</Text>
          <TextInput
            style={styles.contentInput}
            placeholder="문의 내용을 자세히 입력해주세요"
            placeholderTextColor="#AAAAAA"
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
            maxLength={2000}
          />
          <Text style={styles.charCount}>{content.length}/2000</Text>
        </View>

        <View style={styles.divider} />

        {/* 사진 첨부 */}
        <View style={styles.fieldWrap}>
          <View style={styles.imageLabelRow}>
            <Text style={styles.fieldLabel}>사진 첨부</Text>
            <Text style={styles.imageCount}>{images.length}/10</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.imageRow}
          >
            {/* 추가 버튼 */}
            {images.length < 10 && (
              <TouchableOpacity style={styles.addImageBtn} onPress={handleAddImage}>
                <Icon name="camera-outline" size={24} color="#AAAAAA" />
                <Text style={styles.addImageText}>사진 추가</Text>
              </TouchableOpacity>
            )}

            {/* 선택된 이미지들 */}
            {images.map((uri, index) => (
              <View key={index} style={styles.imageWrap}>
                <Image source={{ uri }} style={styles.image} resizeMode="cover" />
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => handleRemoveImage(index)}
                  hitSlop={4}
                >
                  <Icon name="close-circle" size={20} color="#1A1A1A" />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* 안내 문구 */}
        <View style={styles.noticeWrap}>
          <Text style={styles.noticeText}>
            · 문의 접수 후 영업일 기준 1~3일 이내 답변드립니다.
          </Text>
          <Text style={styles.noticeText}>
            · 욕설, 비방, 광고 등 부적절한 내용은 처리되지 않을 수 있습니다.
          </Text>
          <Text style={styles.noticeText}>
            · 사진은 최대 10장까지 첨부 가능합니다.
          </Text>
        </View>
      </ScrollView>

      {/* 하단 등록하기 버튼 */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.submitBtn, !isSubmitEnabled && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={!isSubmitEnabled}
        >
          <Text style={styles.submitBtnText}>등록하기</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default InquiryScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  submitText: { fontSize: 16, fontWeight: '700', color: '#7B2FBE' },
  submitTextDisabled: { color: '#CCCCCC' },

  content: { paddingBottom: 20 },

  fieldWrap: { paddingHorizontal: 16, paddingVertical: 16 },
  fieldLabel: { fontSize: 14, fontWeight: '600', color: '#1A1A1A', marginBottom: 10 },
  charCount: { fontSize: 12, color: '#AAAAAA', textAlign: 'right', marginTop: 6 },

  titleInput: {
    fontSize: 15, color: '#1A1A1A',
    paddingVertical: 12, paddingHorizontal: 0,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  contentInput: {
    fontSize: 15, color: '#1A1A1A',
    minHeight: 200, paddingTop: 0,
  },

  divider: { height: 8, backgroundColor: '#F4F4F4' },

  imageLabelRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginBottom: 10,
  },
  imageCount: { fontSize: 13, color: '#AAAAAA' },
  imageRow: { gap: 10, paddingBottom: 4 },

  addImageBtn: {
    width: 80, height: 80, borderRadius: 10,
    backgroundColor: '#F4F4F4', borderWidth: 1, borderColor: '#E0E0E0',
    alignItems: 'center', justifyContent: 'center', gap: 4,
  },
  addImageText: { fontSize: 11, color: '#AAAAAA' },

  imageWrap: { position: 'relative' },
  image: { width: 80, height: 80, borderRadius: 10, backgroundColor: '#F0F0F0' },
  removeBtn: {
    position: 'absolute', top: -6, right: -6,
    backgroundColor: '#FFFFFF', borderRadius: 10,
  },

  noticeWrap: {
    paddingHorizontal: 16, paddingVertical: 8, gap: 4,
  },
  noticeText: { fontSize: 12, color: '#AAAAAA', lineHeight: 18 },

  footer: {
    paddingHorizontal: 16, paddingVertical: 12,
    borderTopWidth: 1, borderTopColor: '#F0F0F0',
  },
  submitBtn: {
    backgroundColor: '#7B2FBE', borderRadius: 14,
    paddingVertical: 16, alignItems: 'center',
  },
  submitBtnDisabled: { backgroundColor: '#CCCCCC' },
  submitBtnText: { fontSize: 16, color: '#FFFFFF', fontWeight: '700' },
});