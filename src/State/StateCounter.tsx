import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { styles } from './StateCounter.styles';
import { useNavigation } from '@react-navigation/native';

const StateCounter = () => {
  const [count, setCount] = useState(0);
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.openDrawer()}>
        <Text style={{ color: 'green' }}>Open Drawer</Text>
      </TouchableOpacity>
      <Text>State Counter</Text>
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
      <TouchableOpacity onPress={() => navigation.navigate('Reducer Stack Nav' as never)}>
        <Text style={{ color: 'blue' }}>Open Reducer</Text>
      </TouchableOpacity>
    </View>
  );
};

export default StateCounter;
