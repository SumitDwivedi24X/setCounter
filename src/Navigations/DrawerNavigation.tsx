import { createDrawerNavigator } from '@react-navigation/drawer';
import { useWindowDimensions } from 'react-native';

const Drawer = createDrawerNavigator();

const DrawerNavigation = ({ children }: { children: any }) => {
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
      {children}
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
