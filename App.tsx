import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import AartiDetailScreen from './src/screens/AartiDetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#FF9800' }, headerTintColor: '#fff' }}>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Temple Aarti' }} />
        <Stack.Screen name="AartiDetail" component={AartiDetailScreen} options={{ title: 'Aarti Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
