import type { RouteObject } from "react-router-dom";
import { Home } from "@pages/home";
import { Layout } from "@shared/layouts/layout";
import { ContextPage } from "@pages/context/contextPage";
import { ReduxPage } from "@pages/redux/reduxPage";
import { NotFound } from "@pages/notFound/notFound";

export const routesConfig: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "context", element: <ContextPage /> },
      { path: "redux", element: <ReduxPage /> },
      { path: "/*", element: <NotFound /> },
    ],
  },
];
