import { Event } from "./Event";

export type RootStackParamList = {
  Home: undefined;
  Details: Event;
  AddEvent: { onAddEvent: (newEvent: Omit<Event, "id">) => void };
  ApiPosts: undefined;
  ApiPostDetails: { id: number };
  Users: undefined;
  UserDetails: { id: number };
  Todos: undefined;
  FavoritePosts: undefined;
};