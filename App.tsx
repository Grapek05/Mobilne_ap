import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./screens/HomeScreen";
import DetailsScreen from "./screens/DetailsScreen";
import AddEventScreen from "./screens/AddEventScreen";
import ApiPostsScreen from "./screens/ApiPostsScreen";
import ApiPostDetailsScreen from "./screens/ApiPostDetailsScreen";
import { RootStackParamList } from "./types/Navigation";
import UsersScreen from "./screens/UsersScreen";
import TodosScreen from "./screens/TodosScreen";
import UserDetailsScreen from "./screens/UserDetailsScreen";
import FavoritePostsScreen from "./screens/FavoritePostsScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Start" }} />
        <Stack.Screen name="Details" component={DetailsScreen} options={{ title: "Szczegóły" }} />
        <Stack.Screen name="AddEvent" component={AddEventScreen} options={{ title: "Dodaj Wydarzenie" }} />
        <Stack.Screen name="Users" component={UsersScreen} options={{ title: "Użytkownicy" }} />
        <Stack.Screen name="Todos" component={TodosScreen} options={{ title: "Zadania API" }} />
        <Stack.Screen name="ApiPosts" component={ApiPostsScreen} options={{ title: "Internetowe Posty" }} />
        <Stack.Screen name="ApiPostDetails" component={ApiPostDetailsScreen} options={{ title: "Czytaj Post" }} />
        <Stack.Screen name="UserDetails" component={UserDetailsScreen} options={{ title: "Profil Użytkownika" }} />
        <Stack.Screen name="FavoritePosts" component={FavoritePostsScreen} options={{ title: "Ulubione Posty" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}