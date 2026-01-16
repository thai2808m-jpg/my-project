import Login from "./pages/Login";
import Admin from "./pages/Admin";
import User from "./pages/User";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return <Login />;

  return user.role === "admin" ? <Admin /> : <User />;
}

export default App;
