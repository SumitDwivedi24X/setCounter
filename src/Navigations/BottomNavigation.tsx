import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import ReducerCounter from '../Reducer/ReducerCounter';
import ReduxCounter from '../Redux/ReduxCounter';
import StateCounter from '../State/StateCounter';
import { Fontisto } from '@react-native-vector-icons/fontisto';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import DrawerNavigation from './DrawerNavigation';
import { Colors } from '../Constant';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const BottomNavigation = () => {
  const HOME_DRAWER = () => (
    <DrawerNavigation>
      <Drawer.Screen name="Home" component={StateCounter} />
    </DrawerNavigation>
  );
  const REDUX_DRAWER = () => (
    <DrawerNavigation>
      <Drawer.Screen
        name="Home"
        component={ReduxCounter}
        options={{ headerTitle: 'Redux Counter' }}
      />
    </DrawerNavigation>
  );
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
        tabBarShowLabel: true,
        tabBarIcon: ({ color, size }) => {
          let iconName: string;

          if (route.name === 'State') {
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
      <Tab.Screen
        name="Home"
        component={HOME_DRAWER}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name="Reducer"
        component={ReducerCounter}
        options={({ navigation }) => ({
          headerShown: true,
          headerTitle: 'Back',
          headerLeft: () => (
            <Ionicons
              name="arrow-back"
              size={24}
              color={Colors.BLACK}
              style={{ paddingHorizontal: 12 }}
              onPress={() => navigation.goBack()}
            />
          ),
        })}
      />
      <Tab.Screen
        name="Redux"
        component={REDUX_DRAWER}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
};
export default BottomNavigation;
