import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../ui/theme';

import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: '#0b0b0b' },
        tabBarActiveTintColor: colors.white,
        tabBarInactiveTintColor: '#aaa',
        tabBarIcon: ({ color, size, focused }) => {
          let name = 'ellipse-outline';
          if (route.name === 'Home') name = focused ? 'home' : 'home-outline';
          if (route.name === 'Search') name = focused ? 'search' : 'search-outline';
          if (route.name === 'Favorites') name = focused ? 'heart' : 'heart-outline';
          if (route.name === 'Profile') name = focused ? 'person' : 'person-outline';
          return <Ionicons name={name} size={size} color={color} />;
        },
        tabBarLabelStyle: { fontSize: 11 },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}