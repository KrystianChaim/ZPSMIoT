import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

import DevicesScreen from './screens/DevicesScreen';
import { View, Text } from 'react-native';

// Tymczasowy ekran
function ConnectionScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Connection Settings</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Devices') {
              iconName = focused ? 'list' : 'list-outline';
            } else if (route.name === 'Connection') {
              iconName = focused ? 'wifi' : 'wifi-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#2196F3',
          tabBarInactiveTintColor: 'gray',
          headerShown: false
        })}
      >
        <Tab.Screen name="Devices" component={DevicesScreen} />
        <Tab.Screen name="Connection" component={ConnectionScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}