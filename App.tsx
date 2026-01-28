import { View, Text } from 'react-native';
import React from 'react';
import { createStaticNavigation, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SecondScreen from './screens/SecondScreen';
import HomeScreen from './screens/HomeScreen';
import MainAppBar from './components/AppBar';
import { SafeAreaProvider } from 'react-native-safe-area-context';


export type StackHeaderProps = {
  HomeScreen: undefined
  SecondScreen: undefined
};


const MyStack = createNativeStackNavigator({
  screens: {
    HomeScreen,
    SecondScreen

  }
})

const Navigation = createStaticNavigation(MyStack);
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <MyStack.Navigator>
          <MyStack.Screen
            name="HomeScreen"
            component={HomeScreen}
            options={{ header: () => <MainAppBar title="Home" /> }}
          />
          <MyStack.Screen
            name="SecondScreen"
            component={SecondScreen}
            options={{ header: () => <MainAppBar title="Second Screen" /> }}
          />
        </MyStack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}