/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import StateCounter from './src/State/StateCounter';
import ReducerCounter from './src/Reducer/ReducerCounter';
import ReduxCounter from './src/Redux/ReduxCounter';
import { Provider } from 'react-redux';
import { store } from './src/Redux/store';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <StateCounter />
        <ReducerCounter />
        <ReduxCounter />
      </Provider>
    </SafeAreaProvider>
  );
}

export default App;
