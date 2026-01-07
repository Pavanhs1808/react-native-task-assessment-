import React from 'react';
import { SafeAreaView, StatusBar, useColorScheme, Platform } from 'react-native';
import { PostsScreen } from './screens/PostsScreen';

function App(): JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaView style={{ 
      flex: 1, 
      backgroundColor: isDarkMode ? '#0B0B0C' : '#FFFFFF',
      paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0
    }}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor={isDarkMode ? '#0B0B0C' : '#FFFFFF'}
        translucent={false}
      />
      <PostsScreen />
    </SafeAreaView>
  );
}

export default App;
