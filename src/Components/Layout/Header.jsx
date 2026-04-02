import {
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  styled,
  Tooltip,
  Typography,
  Divider,
  ListItemIcon,
} from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { KeyboardArrowDown } from "@mui/icons-material";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import logoImg from "../../Images/blackTextLogo.png";
import { logout } from "../../Redux/authSlice";

const dropdownItems = [
  {
    title: "Logout",
    icon: <LogoutIcon fontSize="20" />,
    navigateTo: "/",
    action: true,
  },
];

const Header = ({ headerHeight = 50, setOpenDrawer = () => {} }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userData = useSelector((state) => state?.auth?.user) || {};
  const fullName = `${userData?.first_name || ""} ${
    userData?.last_name || ""
  }`.trim();

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const onLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <StyledHeader height={headerHeight}>
      <IconButton
        sx={{ ml: "10px", p: 0 }}
        onClick={() => setOpenDrawer((prev) => !prev)}
      >
        <MenuIcon sx={{ color: "#fff" }} />
      </IconButton>

      <Box display="flex" alignItems="center" gap={1} sx={{ ml: "auto" }}>
        <Stack
          className="style-dropdown-wrapper"
          direction="row"
          gap={2}
          alignItems="center"
          onClick={handleMenuOpen}
        >
          <Tooltip title={fullName} arrow>
            <Avatar
              alt={fullName}
              sx={{
                color: "#fff",
                background: "#ffcc00",
                fontSize: 14,
                height: 36,
                width: 36,
              }}
            >
              {(userData?.first_name?.charAt(0) || "") +
                (userData?.last_name?.charAt(0) || "")}
            </Avatar>
          </Tooltip>
          <Typography className="user-name" fontWeight={600}>
            {fullName}
          </Typography>
          <KeyboardArrowDown sx={{ ml: "auto" }} />
        </Stack>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
          PaperProps={{
            elevation: 0,
            sx: {
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
              mt: 1.5,
              "& .MuiAvatar-root": {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              "&::before": {
                content: '""',
                display: "block",
                position: "absolute",
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: "background.paper",
                transform: "translateY(-50%) rotate(45deg)",
                zIndex: 0,
              },
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <MenuItem>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar
                variant="rounded"
                alt={fullName}
                sx={{
                  color: "#fff",
                  background: "#ffcc00",
                  fontSize: 16,
                }}
              >
                {(userData?.first_name?.charAt(0) || "") +
                  (userData?.last_name?.charAt(0) || "")}
              </Avatar>
              <Box sx={{ minWidth: 100, maxWidth: 200 }}>
                <Typography
                  textTransform="capitalize"
                  variant="body1"
                  sx={{
                    width: "100%",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                  color="dark.main"
                >
                  {fullName}
                </Typography>
                <Typography variant="body2">{userData?.email}</Typography>
              </Box>
            </Stack>
          </MenuItem>

          <Divider />
          <MenuItem onClick={onLogout}>
            <ListItemIcon>{dropdownItems[0].icon}</ListItemIcon>
            <Typography color="dark.main">{dropdownItems[0].title}</Typography>
          </MenuItem>
        </Menu>
      </Box>
    </StyledHeader>
  );
};

const StyledHeader = styled(Box)(
  () => `
      width: 100%;
      background: #012425;
      display: flex;
      align-items: center;
      padding-right: 20px;
    
      .style-dropdown-wrapper {
        max-width: 240px;
        width: 100%;
        border: 1px solid #ebebeb80;
        border-radius: 30px;
        padding-right: 16px;
        cursor: pointer;
    
        .user-name {
          white-space: nowrap;
          width: 140px;
          text-overflow: ellipsis;
          overflow: hidden;
          color: #fff;
          font-weight: 400;
          font-size: 14px;
        }
    
        svg {
          color: #fff;
        }
      }
    
      @media (max-width: 650px) {
        .user-name, .custom-textfield-wrapper, .logo-wrapper {
          display: none !important;
        }
    
        .style-dropdown-wrapper {
          width: max-content;
        }
      }
    
      @media (max-width: 800px) {
        .custom-textfield-wrapper {
          display: none;
        }
      }
    `
);

export default Header;
