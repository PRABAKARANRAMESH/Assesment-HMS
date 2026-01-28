import { uniqueId } from "lodash";
import { ReactComponent as SupportIcon } from "@/assets/sidebar/support.svg";
import { ReactComponent as SettingIcon } from "@/assets/sidebar/setting.svg";


export interface MenuItem {
  id: string;
  title: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  href: string;
  roles: string[],
  subitem?: boolean,
}

const SubmenuItems: MenuItem[] = [
  {
    id: uniqueId(),
    title: "Support",
    icon: SupportIcon,
    href: "/support",
    roles: ["HRSS","QC","HRPayroll","Masters"],
    subitem: true, 
  },
  {
    id: uniqueId(),
    title: "Settings",
    icon: SettingIcon,
    href: "/settings",
    roles: ["HRSS","QC","HRPayroll","Masters"],
    subitem: true, 
  },


];


export default SubmenuItems;
