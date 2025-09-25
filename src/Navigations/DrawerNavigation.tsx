import { createDrawerNavigator } from '@react-navigation/drawer';
import { useWindowDimensions } from 'react-native';
import BottomNavigation from './BottomNavigation';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Colors } from '../Constant';

const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  const dimensions = useWindowDimensions();
  const isLargeScreen = dimensions.width >= 768;

  return (
    <Drawer.Navigator
      initialRouteName="Home"
      screenOptions={{
        drawerType: isLargeScreen ? 'permanent' : 'front',
        drawerActiveTintColor: 'green',
        drawerInactiveTintColor: 'gray',
        drawerStyle: { borderColor: 'green', borderWidth: 1 },
        drawerStatusBarAnimation: 'slide',
        drawerContentStyle: { backgroundColor: 'lightyellow' },
      }}
    >
      <Drawer.Screen
        name="Home"
        component={BottomNavigation}
        options={({ route, navigation }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? 'Home';

          const options: any = {
            drawerGestureEnabled: true,
          };

          switch (routeName) {
            case 'Home':
              options.headerTitle = 'Home';
              break;
            case 'Reducer':
              options.headerTitle = 'Back';
              options.headerLeft = () => (
                <Ionicons
                  name="arrow-back"
                  size={24}
                  color={Colors.BLACK}
                  style={{ paddingHorizontal: 12 }}
                  onPress={() => navigation.navigate('Home')}
                />
              );
              options.drawerGestureEnabled = false;
              break;
            case 'Redux':
              options.headerTitle = 'Redux';
              break;
            default:
              options.headerTitle = 'Home';
          }

          return options;
        }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
