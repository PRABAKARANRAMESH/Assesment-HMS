import { useLocation, useNavigate } from "react-router-dom";
import { Box, List, ListItemButton, ListItemIcon, ListItemText, Tooltip } from "@mui/material";
import { useAppSelector, type RootState } from "@/store/store";
import SubmenuItems from "./submenu-items";

const SubSidebarItems = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const pathDirect = pathname;

 const storedUser = sessionStorage.getItem("userData");
const userData = storedUser ? JSON.parse(storedUser) : null;
const role = userData?.role;
 
  // read collapse state from redux
  const customizer = useAppSelector((state: RootState) => state.customizer);
  const isCollapsed = customizer.isCollapse && !customizer.isSidebarHover;
   const filteredItems = SubmenuItems.filter(
    (item) => item.roles.length === 0 || item.roles.includes(role)
  );
  return (
    <Box sx={{ px: 1 }}>
      <List>
        {filteredItems.map((item) => {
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
                  color:selected ? "primary.main" : "inherit",
                  // backgroundColor: selected ? "primary.main" : "transparent",
                  mb: 1,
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
                  <Icon width={32} height={28} />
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

export default SubSidebarItems;
