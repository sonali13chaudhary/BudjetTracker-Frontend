import React, { useState ,useEffect} from "react";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Drawer as MuiDrawer,
  Box,
  Typography,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { appData } from "../../Common/Constant";
import logo from "../../Images/logo.png";
import logoImg from "../../Images/logo_img.png";

const SidebarLayout = ({
  headerHeight = 64,
  openDrawer: open,
  setActiveTab,
}) => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState({
    activeActivity: appData[0]?.rights[0]?.name,
    activeRight: appData[0]?.rights[0]?.name,
  });

  const handleActivityClick = (activity) => {
    navigate(activity.url);
    setActiveTab(activity.url);
    setActiveItem({
      activeActivity: activity.name,
      activeRight: activity.name,
    });
  };

  useEffect(() => {
      navigate(appData[0]?.rights[0]?.url);
      setActiveTab(appData[0]?.rights[0]?.url);
    }, []);

  return (
    <Drawer variant="permanent" open={open}>
      <StyledBox headerHeight={headerHeight}>
        <Box className="top-items">
          <List>
            {appData[0]?.rights.map((activity) => {
              const isActive = activity.name === activeItem.activeActivity;
              return (
                <ListItem disablePadding key={activity.activityName}>
                  <ListItemButton
                    onClick={() => handleActivityClick(activity)}
                    sx={{
                      minHeight: open ? 36 : 56,
                      px: 2.5,
                      justifyContent: open ? "initial" : "center",
                      borderLeft: "3px solid",
                      borderColor: isActive
                        ? (theme) => theme.palette.primary.main
                        : "transparent",
                      background: isActive
                        ? (theme) => alpha(theme.palette.primary.main, 0.1)
                        : "none",
                      "&:hover": {
                        backgroundColor: "#7a7a7a26",
                      },
                    }}
                  >
                    {open ? (
                      <>
                        <ListItemText
                          primary={activity.name}
                          sx={{
                            "& .MuiTypography-root": {
                              fontSize: "16px",
                              fontWeight: isActive ? 700 : 400,
                            },
                          }}
                        />
                      </>
                    ) : (
                      <CollapsedItemContent isActive={isActive}>
                        <Typography className="name-text">
                          {activity.name}
                        </Typography>
                      </CollapsedItemContent>
                    )}
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Box>

        <Box className="footer">
          {open ? (
            <img className="logo" src={logoImg} alt="Logo" loading="lazy" />
          ) : (
            <img className="logo" src={logo} alt="Logo" loading="lazy" />
          )}
        </Box>
      </StyledBox>
    </Drawer>
  );
};

export default SidebarLayout;

const openedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  width: 50,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  "& .MuiDrawer-paper": {
    ...(open ? openedMixin(theme) : closedMixin(theme)),
    background: "none",
    position: "relative",
  },
}));

const StyledBox = styled(Box)(({ headerHeight }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  height: `calc(100vh - ${headerHeight}px)`,
  ".top-items": {
    marginTop: 12,
    height: "calc(100% - 60px)",
    overflowY: "auto",
  },
  ".footer": {
    height: 50,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#012425",
    ".logo": {
      maxWidth: 120,
      width: "50%",
    },
  },
}));

const CollapsedItemContent = styled(Box)(({ isActive }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  "& .name-text": {
    fontSize: "10px",
    textAlign: "center",
    fontWeight: isActive ? 700 : 400,
    color: isActive ? "#012425" : "inherit",
    lineHeight: 1,
    wordBreak: "break-word",
    maxWidth: "100%",
  },
}));
