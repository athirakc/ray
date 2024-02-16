import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import SettingsIcon from "@mui/icons-material/Settings";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import { useNavigate } from "react-router-dom";
import { Stack } from "@mui/material";
import { getRoleDetails } from "../../api/apiCall";
import { colourTheme, secondaryColorTheme } from "../../config";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function Header() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");
  const iUser = localStorage.getItem("userId");
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [menu, setMenu] = React.useState([]);
  const [menuId, setMenuId] = React.useState(0);
  const [activeSubMenuId, setActiveSubMenuId] = React.useState(null);

  React.useEffect(() => {
    if (!iUser) {
      navigate("/");
    }
  }, []);

  React.useEffect(() => {
    const fetchData = async () => {
      const response = await getRoleDetails({ iUser });
      if (response.Status === "Success") {
        const myObject = JSON.parse(response.ResultData);
        setMenu(myObject);
      }
    };
    fetchData();
  }, [iUser]);

  const handleMenuList = () => {
    setAnchorEl(null);
    setAnchorElNav(null); // This line will close the menu
    setActiveSubMenuId(null);
  };

  const handleSubMenu = (event, Id) => {
    setAnchorEl(event.currentTarget);
    setMenuId(Id);
  };
  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
    setActiveSubMenuId(null);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
    setActiveSubMenuId(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const onClickLog = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const handleClickEvent = async (menu) => {
    if (menu.iType == "1") {
      navigate("/summary", { state: menu });
    } else if (menu.iType == "2") {
      navigate("/Reportsummary", { state: menu });
    } else if (menu.iType == "3") {
      navigate("/Attendance", { state: { attendancePage: menu } });
    }

    handleMenuList();
  };

  let menuItems;
  if (activeSubMenuId == null) {
    // Main menu items
    menuItems = menu
      .filter((menuList) => menuList.iType === 0)
      .map((menuList) => (
        <MenuItem
          key={menuList.iScreenId}
          onClick={() => setActiveSubMenuId(menuList.iScreenId)}
        >
          <Typography textAlign="center">{menuList.sScreen}</Typography>
        </MenuItem>
      ));
  } else {
    // Sub-menu items
    menuItems = [
      <MenuItem key="back" onClick={() => setActiveSubMenuId(null)}>
        <ArrowBackIcon sx={{ color: colourTheme }} />
      </MenuItem>,
      ...menu
        .filter((menuList) => menuList.iType === activeSubMenuId)
        .map((menuList) => (
          <MenuItem
            key={menuList.iScreenId}
            onClick={() => handleClickEvent(menuList)}
          >
            <Typography textAlign="center">{menuList.sScreen}</Typography>
          </MenuItem>
        )),
    ];
  }
  return (
    <>
      <AppBar
        position="static"
        sx={{
          bgcolor: `${secondaryColorTheme}`,
          boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.3)", // Changed the vertical offset to 5px
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Avatar
              alt="Logo"
              src="http://103.120.178.195:82/Sang_solutions/assets/images/sang_logo.png"
              sx={{ mr: 2, width: 60, height: 60 }}
            />

            <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>

              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{
                  display: { xs: "block", md: "none" },
                }}
              >
                {menuItems}
              </Menu>
            </Box>

            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                justifyContent: "start",
              }}
            >
              {menu &&
                menu
                  .filter((menuList) => menuList.iType === 0)
                  .map((menuList, index) => (
                    <Button
                      key={menuList.iScreenId}
                      aria-controls="master-menu"
                      aria-haspopup="true"
                      onClick={(e) => handleSubMenu(e, menuList.iScreenId)}
                      variant="#00498E"
                      sx={{
                        mr: 0,
                        bgcolor: `${secondaryColorTheme}`,
                        color: "white",
                      }}
                    >
                      {menuList.sScreen}
                    </Button>
                  ))}

              <Menu
                id="master-menu"
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuList}
              >
                {menu &&
                  menu
                    .filter((menuList) => menuList.iType === menuId)
                    .map((menuList, index) => (
                      <MenuItem
                        key={menuList.iScreenId}
                        onClick={() => handleClickEvent(menuList)}
                      >
                        {menuList.sScreen}
                      </MenuItem>
                    ))}
              </Menu>
            </Box>

            <Box sx={{ flexGrow: 0 }}>
              <SettingsIcon sx={{ marginRight: "20px" }} />
              <PowerSettingsNewIcon
                sx={{ marginRight: "20px" }}
                onClick={onClickLog}
              />
            </Box>

            <Box sx={{ flexGrow: 0 }}>
              <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Stack direction="row" spacing={2}>
                    <Avatar>{userName}</Avatar>
                  </Stack>
                </IconButton>
              </Tooltip>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </>
  );
}
export default Header;
