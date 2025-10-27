import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './src/home';
import TelasScreen from './src/tela';
import RotasScreen from './src/rota';
import BibliotecaScreen from './src/biblioteca';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === 'Home') iconName = 'home-outline';
            else if (route.name === 'Telas') iconName = 'albums-outline';
            else if (route.name === 'Rotas') iconName = 'create-outline';
            else if (route.name === 'Biblioteca') iconName = 'book-outline';

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: 'blue',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Telas" component={TelasScreen} />
        <Tab.Screen name="Rotas" component={RotasScreen} />
        <Tab.Screen name="Biblioteca" component={BibliotecaScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
