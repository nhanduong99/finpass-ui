import { Navigation } from "./navigation";

export interface UserNavigation {
  roleName: string;
  defaultRoute: string;
  navigation: Navigation[];
}

export const UserNavigationMap: UserNavigation[] = [
  {
    roleName: "Implementation",
    defaultRoute: "/dashboard",
    navigation: [
      {
        key: 1,
        displayValue: "My Queue",
        route: "/dashboard",
      },
      {
        key: 2,
        displayValue: "Clients",
        route: "/clients",
      },
      {
        key: 3,
        displayValue: "Reports",
        route: "/reports",
      },
    ],
  },
  {
    roleName: "Billing",
    defaultRoute: "/dashboard",
    navigation: [
      {
        key: 1,
        displayValue: "My Queue",
        route: "/dashboard",
      },
      {
        key: 2,
        displayValue: "Patients",
        route: "/patients",
      },
    ],
  },
  {
    roleName: "Payment",
    defaultRoute: "/dashboard",
    navigation: [
      {
        key: 1,
        displayValue: "My Queue",
        route: "/dashboard",
      },
      {
        key: 2,
        displayValue: "Patients",
        route: "/patients",
      },
    ],
  },
  {
    roleName: "Client",
    defaultRoute: "/client/dashboard",
    navigation: [
      {
        key: 1,
        displayValue: "Dashboard",
        route: "/client/dashboard",
      },
      {
        key: 2,
        displayValue: "Facility Details",
        route: "/client",
      },
      {
        key: 3,
        displayValue: "Transations",
        route: "/client",
      },
      {
        key: 4,
        displayValue: "Users",
        route: "/client",
      },
    ],
  },
  {
    roleName: "Patient",
    defaultRoute: "/patient/dashboard",
    navigation: [
      {
        key: 1,
        displayValue: "My Active Payment Programs",
        route: "/patient/dashboard",
      },
      {
        key: 2,
        displayValue: "Completed Payment Programs",
        route: "/patient",
      },
      {
        key: 3,
        displayValue: "Canceled Payment Programs",
        route: "/patient",
      },
    ],
  },
  {
    roleName: "Admin",
    defaultRoute: "/admin/roles",
    navigation: [
      {
        key: 1,
        displayValue: "Roles",
        route: "/admin/roles",
      },
      {
        key: 2,
        displayValue: "Users",
        route: "/admin/users",
      },
      {
        key: 3,
        displayValue: "Configuration",
        route: "/admin/configuration",
      },
      {
        key: 4,
        displayValue: "Logs",
        route: "/admin/logs",
      },
    ],
  },
];
