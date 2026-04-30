import React, { useRef } from 'react';
import { TextInput } from 'react-native';
import { Gray } from '../../styles/colors/Primary';
import { FlexedTextInputType } from '../../type/textInputType';
import { TextInputStyle } from '../../styles/TextInput';


export function TextInputCustom({
  placeholder,
  value,
  maxLength,
  returnKeyType = 'done',
  newStyle,
  onSubmitEditing,
  onChangeText,
 }: FlexedTextInputType) {
  const textInputRef = useRef<TextInput>(null);

  return (
    <TextInput
      value={value}
      ref={textInputRef}
      placeholder={placeholder}
      maxLength={maxLength}
      onChangeText={onChangeText}
      onSubmitEditing={() => onSubmitEditing?.(value)}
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


