import { StyleSheet } from 'react-native';
import { Gray, PrimaryColor } from './colors/Primary';

export const WritePageStyles = StyleSheet.create({
  container: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    marginBottom: 100,
    backgroundColor: PrimaryColor.WHITE,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: Gray.GRAY5,
  },
  subTitle: {
    marginBottom: 10,
    marginTop: 40,
  },
  button: {
    flex: 1,
    margin: 5,
    paddingVertical: 16,
    backgroundColor: Gray.GRAY3,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
  },
  timeButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 28,
  },
  timeButton: {
    backgroundColor: Gray.GRAY3,
    padding: 8,
    borderRadius: 8,
  },
});
