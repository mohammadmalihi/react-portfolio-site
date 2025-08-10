import React from "react";
import { BrowserRouter, Routes, Route, RouteObject } from "react-router-dom";

import { dImport } from "./utilities/helper";
// import "@fortawesome/fontawesome-free/css/all.min.css";
import {
  fetchInactivitySettings,
  setInactivityInterval,
} from "./setting/autoLogout/autoLogout";

import process from "process";
window.process = process;

// Dynamic imports
const Home = dImport("Home");
// const Panel = dImport("Panel");
// const Login = dImport("Login");
// const Services = dImport("Services");
// const Mozayede = dImport("Mozayede");
// const Faq = dImport("Faq");
// const Cost = dImport("Cost");
// const Description = dImport("Description");
// const Docs = dImport("Docs");
// const Inquiry = dImport("Inquiry");
// const Instructions = dImport("Instructions");
// const Offers = dImport("Offers");
// const Process = dImport("Process");
// const Statistics = dImport("Statistics");
// const Survey = dImport("Survey");
// const NotFound = dImport("404");
// const Dashboard = dImport("CreateService");
// const FormPage = dImport("FormPage");

const basePath = process.env.PUBLIC_URL || "/rp";

const renderRoutes = (routes: RouteObject[]) => {
  return routes.map((route, index) => {
    const { path, element, children } = route;
    return (
      <Route key={index} path={path} element={element}>
        {children && renderRoutes(children)}
      </Route>
    );
  });
};

export const App: React.FC = () => {
  const routes: RouteObject[] = [
    {
      path: `${basePath}`,
      element: <Home />,
    },
    // {
    //   path: `${basePath}/services/:id`,
    //   element: <Services />,
    // },
    // {
    //   path: `${basePath}/services/faq/:id`,
    //   element: <Faq />,
    // },
    // {
    //   path: `${basePath}/services/cost/:id`,
    //   element: <Cost />,
    // },
    // {
    //   path: `${basePath}/services/description/:id`,
    //   element: <Description />,
    // },
    // {
    //   path: `${basePath}/services/docs/:id`,
    //   element: <Docs />,
    // },
    // {
    //   path: `${basePath}/services/inquiry/:id`,
    //   element: <Inquiry />,
    // },
    // {
    //   path: `${basePath}/services/instructions/:id`,
    //   element: <Instructions />,
    // },
    // {
    //   path: `${basePath}/services/offers/:id`,
    //   element: <Offers />,
    // },
    // {
    //   path: `${basePath}/services/process/:id`,
    //   element: <Process />,
    // },
    // {
    //   path: `${basePath}/services/statistics/:id`,
    //   element: <Statistics />,
    // },
    // {
    //   path: `${basePath}/services/survey/:id`,
    //   element: <Survey />,
    // },
    // {
    //   path: `${basePath}/mozayede`,
    //   element: <Mozayede />,
    // },
    // {
    //   path: `${basePath}/login`,
    //   element: <Login />,
    // },
    // {
    //   path: `${basePath}/panel`,
    //   element: <Panel />,
    //   children: [
    //     {
    //       path: "services/create",
    //       element: <Dashboard />,
    //     },
    //     // {
    //     //   path: "formPage",
    //     //   element: <FormPage />,
    //     // },
    //   ],
    // },
    // {
    //   path: "*",
    //   element: window.location.pathname.startsWith(basePath) ? (
    //     <NotFound />
    //   ) : (
    //     <></>
    //   ),
    // },
  ];

  return (
    <React.StrictMode>
      <BrowserRouter>
        <Routes>{renderRoutes(routes)}</Routes>
      </BrowserRouter>
    </React.StrictMode>
  );
};
