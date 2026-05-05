import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { DashboardOverview } from "./components/pages/DashboardOverview";
import { Products } from "./components/pages/Products";
import { Orders } from "./components/pages/Orders";
import { Customers } from "./components/pages/Customers";
import { Inventory } from "./components/pages/Inventory";
import { Payments } from "./components/pages/Payments";
import { Invoices } from "./components/pages/Invoices";
import { Analytics } from "./components/pages/Analytics";
import { Promotions } from "./components/pages/Promotions";
import { Reviews } from "./components/pages/Reviews";
import { Settings } from "./components/pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: DashboardOverview },
      { path: "products", Component: Products },
      { path: "orders", Component: Orders },
      { path: "customers", Component: Customers },
      { path: "inventory", Component: Inventory },
      { path: "payments", Component: Payments },
      { path: "invoices", Component: Invoices },
      { path: "analytics", Component: Analytics },
      { path: "promotions", Component: Promotions },
      { path: "reviews", Component: Reviews },
      { path: "settings", Component: Settings },
    ],
  },
]);
