import { View, Text, Touchable, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { styles } from './StateCounter.styles';

const StateCounter = () => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text>StateCounter</Text>
      <Text>Count: {count}</Text>
      <View style={styles.counterContainer}>
        <TouchableOpacity
          onPress={() => setCount(count - 1)}
          style={styles.button}
        >
          <Text>Decrement Count ( − )</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setCount(count + 1)}
          style={styles.button}
        >
          <Text>Increment Count ( + )</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default StateCounter;
