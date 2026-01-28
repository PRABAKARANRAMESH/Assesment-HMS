import { uniqueId } from "lodash";
import { ReactComponent as IconDashBoard } from "@/assets/sidebar/dashboard.svg";
import { ReactComponent as Mangeclient } from "@/assets/sidebar/mangeclient.svg";

import { ReactComponent as IconSettings } from "@/assets/sidebar/setting.svg";

export interface MenuItem {
  id: string;
  title: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  href: string;
  roles: string[],
  subitem?: boolean,
}

const Menuitems: MenuItem[] = [
  {
    id: uniqueId(),
    title: "Dashboard",
    icon: IconDashBoard,
    href: "/dashboard",
    roles: ["Admin", "User"],
  },
  {
    id: uniqueId(),
    title: "Invoice",
    icon: Mangeclient, // Reusing existing icon for now
    href: "/invoices",
    roles: ["Admin", "User"],
  },
  // {
  //   id: uniqueId(),
  //   title: "Manage Clients", // Admin only example
  //   icon: Mangeclient,
  //   href: "/manage-clients",
  //   roles: ["Admin"],
  // },
  {
    id: uniqueId(),
    title: "Settings",
    icon: IconSettings,
    href: "/settings",
    roles: ["Admin", "User"],
  },
];

export default Menuitems;
