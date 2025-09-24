import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomNavigation from './BottomNavigation';
import ReducerCounter from '../Reducer/ReducerCounter';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Colors } from '../Constant';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={BottomNavigation}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Reducer Stack Nav"
        component={ReducerCounter}
        options={({ navigation }) => ({
          headerShown: true,
          headerTitle: 'Back',
          headerLeft: () => (
            <Ionicons
              name="arrow-back"
              size={24}
              color={Colors.BLACK}
              style={{ paddingRight: 12 }}
              onPress={() => navigation.goBack()}
            />
          ),
        })}
      />
    </Stack.Navigator>
  );
};

export default StackNavigation;
