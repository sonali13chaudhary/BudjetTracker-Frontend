import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FallbackLoader } from "./Common/FallBackLoader";
import Login from "./Components/Authentication/Login";
import Signup from "./Components/Authentication/Signup";
import PublicRoute from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
import DashboardLayout from "./Components/Layout/Index";
import Dashboard from "./Components/Tracker/Dashboard";
import Budget from "./Components/Tracker/Budget";
import Transaction from "./Components/Tracker/Transaction";
import Categories from "./Components/Tracker/Categories";

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />

        <Route
          path="/"
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route
            path="dashboard"
            element={
              <Suspense fallback={<FallbackLoader />}>
                <Dashboard />
              </Suspense>
            }
          />
          <Route
            path="budget"
            element={
              <Suspense fallback={<FallbackLoader />}>
                <Budget />
              </Suspense>
            }
          />
          <Route
            path="transaction"
            element={
              <Suspense fallback={<FallbackLoader />}>
                <Transaction />
              </Suspense>
            }
          />
          <Route
            path="categories"
            element={
              <Suspense fallback={<FallbackLoader />}>
                <Categories />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
