import React, { useState, useEffect } from "react";
import { Tabs, Tab, Box } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

export interface TabItem {
  label: string; // Tab display text
  path?: string;  // Route path for the tab
}

interface CommonTabsProps {
  tabs: TabItem[];
  initialTab?: string; // Optional: label of default active tab
  onTabChange?: (newValue: number) => void;
}

const CommonTabs: React.FC<CommonTabsProps> = ({ tabs, initialTab, onTabChange }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine initial tab index based on route or initialTab prop
  const initialIndex = tabs.findIndex(
    (tab) => tab.path === location.pathname || tab.label === initialTab
  );

  const [activeTab, setActiveTab] = useState(initialIndex >= 0 ? initialIndex : 0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    if (onTabChange) {
      onTabChange(newValue);
    } else if (tabs[newValue].path) {
      navigate(tabs[newValue].path);
    }
  };

  useEffect(() => {
    // Sync active tab with URL changes
    const currentIndex = tabs.findIndex((tab) => tab.path === location.pathname);
    if (currentIndex >= 0 && currentIndex !== activeTab) setActiveTab(currentIndex);
  }, [location.pathname]);

  return (
    <Box sx={{ borderBottom: 1, borderColor: "divider",overflowX:'auto' }}>
      <Tabs
       variant="scrollable"      // <-- Makes tabs scrollable
        scrollButtons="auto"      // <-- Show scroll buttons when needed
        allowScrollButtonsMobile  // <-- Enable scroll buttons on mobile
        value={activeTab}
        onChange={handleChange}
        textColor="primary"
        indicatorColor="primary"
      >
        {tabs.map((tab, index) => (
          <Tab
            key={tab.path}
            label={tab.label}
            sx={{
              textTransform: "none",
              fontWeight: activeTab === index ? 600 : 400,
              color: activeTab === index ? "black" : "grey.600",
            }}
          />
        ))}
      </Tabs>
    </Box>
  );
};

export default CommonTabs;
