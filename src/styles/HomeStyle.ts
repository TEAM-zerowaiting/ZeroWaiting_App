import { Dimensions, StyleSheet } from 'react-native';
import { PrimaryColor } from './colors/Primary';

const screenWidth = Dimensions.get('window').width;
const CategorViewheight = (screenWidth - 16 * 2);

export const HomeStyle = StyleSheet.create({
  scrollView: {
    paddingHorizontal: 16,
  },
  container: {
    // 세로 간격 evenly
    borderRadius: 20,
    width: '100%',
    height: CategorViewheight,
    backgroundColor: PrimaryColor.WHITE,
    flex: 1,
    justifyContent: 'space-evenly',
  },
  row: {
    // 가로 간격 evenly
    flexDirection: 'row',
    justifyContent: 'space-evenly',

  },
});
