import React, { useRef } from 'react';
import { TextInput } from 'react-native';
import { Gray } from '../../styles/colors/Primary';
import { FlexedTextInputType } from '../../type/textInputType';
import { TextInputStyle } from '../../styles/TextInput';


export function FlexedTextInput({
  placeholder,
  value,
  scrollViewRef,
  maxLength,
  returnKeyType = 'done',
  newStyle,
  onChangeText,
 }: FlexedTextInputType) {
  const textInputRef = useRef<TextInput>(null);

  const handleContentSizeChange = () => {
    if (scrollViewRef?.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  };

  return (
    <TextInput
      value={value}
      ref={textInputRef}
      placeholder={placeholder}
      maxLength={maxLength}
      multiline
      onContentSizeChange={handleContentSizeChange}
      onChangeText={onChangeText}
      returnKeyType={returnKeyType}
      style={newStyle ? {
        borderWidth: newStyle.borderWidth,
        borderColor: newStyle.borderColor,
        borderRadius: newStyle.borderRadius,
        padding: newStyle.padding,
        marginBottom: newStyle.marginBottom,
      } : TextInputStyle.FlexedTextInput}
      placeholderTextColor={Gray.GRAY4}
    />
  );
}


