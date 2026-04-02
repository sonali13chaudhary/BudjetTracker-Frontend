import React, { memo, useState } from "react";
import { Outlet } from "react-router-dom";
import { Box, styled, Stack, Typography } from "@mui/material";
import { FallbackLoader } from "../../Common/FallBackLoader";
import SidebarLayout from "./SidebarLayout";
import { useSelector } from "react-redux";
import Header from "./Header";
const footerHeight = "4rem";

const DashboardLayout = () => {
  const headerHeight = 50;
  const userData = useSelector((state) => state?.auth?.user) || {};
  const [openDrawer, setOpenDrawer] = useState(true);
  const [activeTab, setActiveTab] = useState(null);
  return (
    <>
      {userData ? (
        <StyledDashboardContainer>
          <Header setOpenDrawer={setOpenDrawer} />

          <Stack
            direction={"row"}
            sx={{ height: `calc(100% - ${headerHeight}px)` }}
          >
            <SidebarLayout
              openDrawer={openDrawer}
              setOpenDrawer={setOpenDrawer}
              headerHeight={headerHeight}
              setActiveTab={setActiveTab}
            />

            <Box
              className="content-wrapper sidebar-scroll"
              sx={{
                width: `calc(100% - 0px)`,
                height: "100%",
                overflow: "hidden",
                overflowY: "scroll",
              }}
            >
              <Content>
                <Box
                  position={"relative"}
                  sx={{ minHeight: `calc(100% - ${footerHeight})`, p: 2 }}
                >
                  <Outlet />
                </Box>
                <Footer />
              </Content>
            </Box>
          </Stack>
        </StyledDashboardContainer>
      ) : (
        <FallbackLoader />
      )}
    </>
  );
};

export default DashboardLayout;

const StyledDashboardContainer = styled(Box)(
  () => `
  height: 100vh;
 overflow:hidden;

  .content-wrapper {
    display:flex;
    flex-direction:column;
    .content {
     height:100%;
    }
  }

  .footer {
    margin-top:auto;
    height: ${footerHeight};
    box-shadow: 0 0.15rem 1.75rem 0 rgb(58 59 69 / 15%);
  }

  .right-sidebar {
    width:240px;
    max-height:calc(100vh - 70px);
    overflow-y:scroll;
    min-width: 255px;
    box-shadow: 1px 20px 20px 7px rgba(82 63 105 / 10%);

    .close-btn-bar {
      position: absolute;
      right: 15px;
      top: 10px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: lightgray;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor:pointer;
    }

    .bottom-line {
      border: 0.1px solid lightgray;
    }

    .user-role 
    gap:2px;
    svg {
      margin-top: -1px;
      width: 24px;
      height: 20px;
      g [fill] {
        fill: #6777ef;
      }
    }

    .right-name{
    font-size: 13px;
    padding: 5px 27px;
    position: relative;
    cursor:pointer;
    
    text-wrap: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    transition: box-shadow  0.3s ease-in-out;
    transition:  font-weight 0.3s ease-in-out;

    &:hover{
    font-size: 16px !important;
    font-weight:600;
    box-shadow: 7px 5px 10px lightgray"
    padding: 10px 27px !important;
    background:#1f2541
    
    }
    }
    .active-right-name{
      color: #6777ef;
    border-right: 4px solid #6777ef;
    font-size: 16px !important;
    padding: 5px 27px !important;
    font-weight:600;

    }
  }
`
);

const Content = memo(({ children }) => {
  return <Box className="content">{children}</Box>;
});

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <Typography
          align="center"
          sx={{
            fontSize: "12px",
            color: "#757575",
            lineHeight: "64px",
          }}
        >
          Copyright © 2025 Budget-Tracker
        </Typography>
      </footer>
    </>
  );
};
