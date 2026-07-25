import { useAuth } from "../../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center">
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}

export default Dashboard;
