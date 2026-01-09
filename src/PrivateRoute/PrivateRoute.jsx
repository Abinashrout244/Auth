import React, { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import { Navigate, useLocation } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const loaction = useLocation();

  if (loading) {
    return (
      <div className="text-4xl font-semibold text-center p-20">
        Loading......
      </div>
    );
  }
  if (user) {
    return children;
  }

  return <Navigate to="/" state={{ from: loaction }} replace />;
};

export default PrivateRoute;
