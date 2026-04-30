import { ScrollView } from 'react-native';

export type FlexedTextInputType = {
  placeholder: string;
  value: string;
  scrollViewRef?: React.RefObject<ScrollView | null>;
  maxLength: number;
  returnKeyType?: 'done' | 'next' | 'go' | 'search' | 'send' | 'default';
  newStyle?: {
    borderWidth: number,
    borderColor: string,
    borderRadius: number,
    padding: number,
    marginBottom: number,
  }
  onSubmitEditing?: (text: string) => void;
  onChangeText: (text: string) => void;
};
