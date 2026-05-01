import { StyleSheet } from 'react-native';
import { Gray } from './colors/Primary';

export const TextInputStyle = StyleSheet.create({
  TextPhoneInput: {
    flex: 1,
    height: 55,
    borderRadius: 20,
    marginBottom: 8,
    paddingHorizontal: 15,
    fontSize: 17,
    backgroundColor: Gray.GRAY1,
    borderWidth: 0.5,
    borderColor: Gray.GRAY3,
  },
  TextInput: {
    height: 55,
    borderRadius: 20,
    marginBottom: 8,
    width: '100%',
    paddingHorizontal: 15,
    fontSize: 17,
    backgroundColor: Gray.GRAY1,
    borderWidth: 0.5,
    borderColor: Gray.GRAY3,
  },
  TextInputLast: {
    height: 55,
    borderRadius: 20,
    marginBottom: 16,
    width: '100%',
    paddingHorizontal: 15,
    fontSize: 17,
    backgroundColor: Gray.GRAY1,
    borderWidth: 0.5,
    borderColor: Gray.GRAY3,
  },

  FlexedTextInput: {
    borderRadius: 15,
    marginBottom: 8,
    width: '100%',
    padding: 15,
    fontSize: 17,
    borderWidth: 0.5,
    borderColor: Gray.GRAY3,
    backgroundColor: Gray.GRAY1,
  },
});
