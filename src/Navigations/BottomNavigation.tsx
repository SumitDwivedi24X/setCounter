import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ReducerCounter from '../Reducer/ReducerCounter';
import ReduxCounter from '../Redux/ReduxCounter';
import StateCounter from '../State/StateCounter';
import { Fontisto } from '@react-native-vector-icons/fontisto';

const Tab = createBottomTabNavigator();

const BottomNavigation = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
        tabBarShowLabel: true,
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName: any;

          if (route.name === 'Home') {
            iconName = 'react';
          } else if (route.name === 'Reducer') {
            iconName = 'spinner';
          } else if (route.name === 'Redux') {
            iconName = 'redux';
          } else {
            iconName = 'nav-icon-a';
          }

          return <Fontisto name={iconName} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={StateCounter} />
      <Tab.Screen name="Reducer" component={ReducerCounter} />
      <Tab.Screen name="Redux" component={ReduxCounter} />
    </Tab.Navigator>
  );
};
export default BottomNavigation;
