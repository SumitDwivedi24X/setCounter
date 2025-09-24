import { View, Text, TouchableOpacity } from 'react-native';
import React, { useReducer } from 'react';
import { styles } from './ReducerCounter.styles';

const initialCount = 0;

const reducer = (state: number, action: { type: string }) => {
  switch (action.type) {
    case 'decrement':
      return state - 1;
    case 'increment':
      return state + 1;
    default:
      return state;
  }
};

const ReducerCounter = () => {
  const [count, dispatch] = useReducer(reducer, initialCount);
  return (
    <View style={styles.container}>
      <Text>Reducer Counter</Text>
      <Text>Count: {count}</Text>
      <View style={styles.counterContainer}>
        <TouchableOpacity
          onPress={() => dispatch({ type: 'decrement' })}
          style={styles.button}
        >
          <Text>Decrement Count ( − )</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => dispatch({ type: 'increment' })}
          style={styles.button}
        >
          <Text>Increment Count ( + )</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ReducerCounter;
