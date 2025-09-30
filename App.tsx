
import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import ChannelListScreen from './src/screens/ChannelListScreen';
import VideoPlayerScreen from './src/screens/VideoPlayerScreen';

// Definindo os tipos de parâmetros para cada rota
type RootStackParamList = {
  ChannelList: undefined;
  VideoPlayer: { channel: { name: string; url: string; category: string } };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <NavigationContainer theme={DarkTheme}> // Aplicando o tema dark padrão
      <StatusBar barStyle="light-content" />
      <Stack.Navigator 
        initialRouteName="ChannelList"
        screenOptions={{
          headerShown: false, // Oculta o cabeçalho em todas as telas
        }}
      >
        <Stack.Screen
          name="ChannelList"
          component={ChannelListScreen}
        />
        <Stack.Screen
          name="VideoPlayer"
          component={VideoPlayerScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

