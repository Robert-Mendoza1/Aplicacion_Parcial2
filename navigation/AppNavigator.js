import React from "react";
import { createStackNavigator } from "@react-navigation/stack"; // Cambiado a Stack estándar

import HomeScreen from "../screens/HomeScreen";
import ExampleEvent from "../screens/ExampleEvent";
import CounterScreen from "../screens/Counter";
import AboutMeScreen from "../screens/AboutMeScreen";
import FoodFavScreen from "../screens/FoodFavScreen";
import MoviesFavScreen from "../screens/MoviesFavScreen";


const Stack = createStackNavigator();
export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'Inicio' }} 
      />
      <Stack.Screen 
        name="ExampleEvent" 
        component={ExampleEvent} 
        options={{ title: 'Eventos' }} 
      />
      <Stack.Screen 
        name="Counter" 
        component={CounterScreen} 
        options={{ title: 'Contador' }} 
      />
      <Stack.Screen 
        name="AboutMe" 
        component={AboutMeScreen} 
        options={{ title: 'Acerca de mí' }} 
      />
      <Stack.Screen 
        name="FoodFav" 
        component={FoodFavScreen} 
        options={{ title: 'Comidas favoritas' }} 
      />
      <Stack.Screen 
        name="MoviesFav" 
        component={MoviesFavScreen} 
        options={{ title: 'Películas favoritas' }} 
      />
    </Stack.Navigator>
  );
}