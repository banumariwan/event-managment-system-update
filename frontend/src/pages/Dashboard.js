import EventList from "../components/EventList";
import LogoutButton from "../components/LogoutButton";

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <LogoutButton />
      <EventList />
    </div>
  );
}
