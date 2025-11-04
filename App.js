import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import HomePage from './screens/HomePage';
import AreaPage from './screens/AreaPage';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#2c3e50" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2c3e50',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomePage} 
          options={{ 
            title: 'Domus',
            headerShown: true 
          }} 
        />
        <Stack.Screen 
          name="Area" 
          component={AreaPage} 
          options={({ route }) => ({ 
            title: route.params?.title || 'Área'
          })} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
