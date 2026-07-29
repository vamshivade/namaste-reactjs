import React, { useState, lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";

import Header from "./components/Header";
import Body from "./components/Body";

import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

// import About from "./components/About";
import Contact from "./components/Contact";
import { Error } from "./components/Error";
import ShimmerUI from "./components/ShimmerUI";

// import RestaurantCardList from "./components/RestaurantCardList";

const RestaurantCardList = lazy(
  () => import("./components/RestaurantCardList"),
);

const About = lazy(() => import("./components/About"));

const Pagination = lazy(
  () => import("./components/pagination/components/Pagination"),
);

function AppLayout() {
  return (
    <div className="page-container">
      <Header />
      <Suspense fallback={<ShimmerUI />}>
        <Outlet />
      </Suspense>
    </div>
  );
}

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "/", element: <Body /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/pagination", element: <Pagination /> },
      {
        path: "restaurantCardList/:id",
        element: <RestaurantCardList />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);
