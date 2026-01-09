import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import PrivateRoute from "./PrivateRoute/PrivateRoute";

function App() {
  const appRouter = createBrowserRouter([
    { path: "/", element: <Signup /> },
    { path: "/login", element: <Login /> },
    {
      path: "/home",
      element: (
        <PrivateRoute>
          <Home />
        </PrivateRoute>
      ),
    },
  ]);
  return <RouterProvider router={appRouter} />;
}

export default App;
