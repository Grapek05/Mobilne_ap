import { ScrollView } from "react-native";
import ListItem from "./ListItem";

type Event = {
  id: number;
  title: string;
  description: string;
  location: string;
  isHighlighted?: boolean;
};

type EventListProps = {
  data: Event[];
};

export default function EventList({ data }: EventListProps) {
  return (
    <ScrollView>
      {data.map((event) => (
        <ListItem
          key={event.id}
          title={event.title}
          description={event.description}
          location={event.location}
          isHighlighted={event.isHighlighted}
        />
      ))}
    </ScrollView>
  );
}