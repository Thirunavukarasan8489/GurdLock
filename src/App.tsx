import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { C } from './constants/colors';
import { AppProvider } from './context/AppContext';
import { RootNavigator } from './navigation/RootNavigator';

function App(): React.JSX.Element {
  return (
    <View style={styles.root}>
      <SafeAreaProvider>
        <AppProvider>
          <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
          <RootNavigator />
        </AppProvider>
      </SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

export default App;
