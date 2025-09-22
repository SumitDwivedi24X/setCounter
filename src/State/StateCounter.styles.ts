import { StyleSheet } from 'react-native';
import { Colors } from '../Constant';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  counterContainer: {
    flexDirection: 'row',
    padding: 10,
    borderRadius: 5,
    gap: 30,
  },
  button: {
    padding: 10,
    backgroundColor: Colors.GREY,
    borderRadius: 5,
  },
});
