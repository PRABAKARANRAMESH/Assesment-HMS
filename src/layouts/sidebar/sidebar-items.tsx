import { useLocation, useNavigate } from "react-router-dom";
import { Box, List, ListItemButton, ListItemIcon, ListItemText, Tooltip, useMediaQuery } from "@mui/material";
import { useAppSelector, type RootState } from "../../store/store";
import Menuitems from "./menu-items";
import SubmenuItems from "./submenu-items";
interface SidebarItemsProps {
  showSubitems?: boolean;
}

const SidebarItems: React.FC<SidebarItemsProps> = ({ showSubitems = false }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const pathDirect = pathname;

  const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up('lg'));

  // read collapse state from redux
  const customizer = useAppSelector((state: RootState) => state.customizer);
  const isCollapsed = customizer.isCollapse && lgUp;
  const itemsToRender =showSubitems? SubmenuItems:Menuitems
  
  return (
    <Box sx={{ px: 1 }}>
      <List>
        {itemsToRender.map((item) => {
          const Icon = item.icon;
          const selected=  pathname === item.href || pathDirect.startsWith(item?.href + "/")

          return (
            <Tooltip
              key={item.id}
              title={isCollapsed ? item.title : ""}
              placement="right"
              arrow
            >
              <ListItemButton
                selected={selected}
                onClick={() => navigate(item.href)}
                sx={{
                  borderRadius: `${customizer.borderRadius}px`,
                  color: "inherit",
                  backgroundColor: selected ? "rgba(255, 255, 255, 0.15) !important" : "transparent",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    color: "inherit",
                  },
                  mb: 1,
                  // Ensure text/icons are visible on colored backgrounds
                  ".MuiTypography-root, .MuiListItemIcon-root": {
                    color: "inherit"
                  }
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    color: "inherit",
                    mr: isCollapsed ? 0 : 2,
                    justifyContent: "center",
                  }}
                >
                  <Icon width={24} height={24} />
                </ListItemIcon>
                {!isCollapsed && <ListItemText primary={item.title} />}
              </ListItemButton>
            </Tooltip>
          );
        })}
      </List>
    </Box>
  );
};

export default SidebarItems;
