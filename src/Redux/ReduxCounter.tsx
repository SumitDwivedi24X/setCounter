import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { styles } from './ReduxCounter.styles';
import { useAppDispatch, useAppSelector } from './hooks';
import { decrement, increment } from './counterSlice';

const ReduxCounter = () => {
  const dispatch = useAppDispatch();
  const count = useAppSelector(state => state.counter.value);

  return (
    <View style={styles.container}>
      <Text>Redux Counter</Text>
      <Text>Count: {count}</Text>
      <View style={styles.counterContainer}>
        <TouchableOpacity
          onPress={() => dispatch(decrement())}
          style={styles.button}
        >
          <Text>Decrement Count ( − )</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => dispatch(increment())}
          style={styles.button}
        >
          <Text>Increment Count ( + )</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ReduxCounter;
