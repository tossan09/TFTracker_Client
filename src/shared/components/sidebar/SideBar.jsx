import * as React from "react";
import {
  Box,
  Drawer,
  useTheme,
  Avatar,
  Typography,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Collapse,
  IconButton,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { Link } from "react-router-dom";
import {
  HomeIcon,
  CompsIcon,
  MatchIcon,
  FullMatchIcon,
  PatchSetIcon,
  TournamentIcon,
  OpenSidebarIcon,
} from "../tablesComponents/styledIcons.js";
import LoginIcon from "@mui/icons-material/Login";
import LoginDialog from "./LoginDialog.jsx";

export default function Sidebar({ children }) {
  const theme = useTheme();

  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const [open, setOpen] = React.useState(true);
  const handleClick = () => {
    setOpen(!open);
  };

  //login
  const [openLogin, setOpenLogin] = React.useState(false);

  return (
    <>
      <Drawer open={true} variant="persistent">
        <Box
          width={sidebarOpen ? theme.spacing(24) : theme.spacing(8)}
          height="100%"
          display="flex"
          flexDirection="column"
        >
          <IconButton onClick={toggleSidebar} sx={{ alignSelf: "flex-start" }}>
            <OpenSidebarIcon />
          </IconButton>
          <Box
            width="100%"
            height={theme.spacing(20)}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            {sidebarOpen && (
              <Avatar
                sx={{ height: theme.spacing(12), width: theme.spacing(12) }}
                src="public/zoe.webp"
              />
            )}
          </Box>
          <Box
            width="100%"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            {sidebarOpen && (
              <Typography
                component={Link}
                to="/"
                variant="h2"
                sx={{
                  fontSize: 25,
                  marginBottom: 1,
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                Tossan#BR1
              </Typography>
            )}
          </Box>

          <Divider />

          <Box flex={1}>
            <List component="nav">
              <ListItemButton component={Link} to="/">
                <ListItemIcon>
                  <HomeIcon />
                </ListItemIcon>
                {sidebarOpen && <ListItemText primary="Home" />}
              </ListItemButton>

              <ListItemButton onClick={handleClick}>
                <ListItemIcon>
                  <MatchIcon />
                </ListItemIcon>
                {sidebarOpen && <ListItemText primary="Stats" />}
                {sidebarOpen && (open ? <ExpandLess /> : <ExpandMore />)}
              </ListItemButton>
              <Collapse in={open} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  <ListItemButton
                    component={Link}
                    to="/FullMatches"
                    sx={{ pl: 4 }}
                  >
                    <ListItemIcon>
                      <FullMatchIcon />
                    </ListItemIcon>
                    {sidebarOpen && <ListItemText primary="Match" />}
                  </ListItemButton>
                  <ListItemButton component={Link} to="/comps" sx={{ pl: 4 }}>
                    <ListItemIcon>
                      <CompsIcon />
                    </ListItemIcon>
                    {sidebarOpen && <ListItemText primary="Comp" />}
                  </ListItemButton>
                </List>
              </Collapse>
            </List>

            <ListItemButton component={Link} to="/patch">
              <ListItemIcon>
                <PatchSetIcon />
              </ListItemIcon>
              {sidebarOpen && <ListItemText primary="Edit" />}
            </ListItemButton>

            <ListItemButton component={Link} to="/tournament">
              <ListItemIcon>
                <TournamentIcon />
              </ListItemIcon>
              {sidebarOpen && <ListItemText primary="TPC" />}
            </ListItemButton>
          </Box>
          <Box>
            <ListItemButton
              onClick={() => setOpenLogin(true)}
              sx={{
                backgroundColor: "#333131",
                "&:hover": { backgroundColor: "#8a8787" },
              }}
            >
              <ListItemIcon>
                <LoginIcon />
              </ListItemIcon>
              {sidebarOpen && <ListItemText primary="Login" />}
            </ListItemButton>
          </Box>
        </Box>
      </Drawer>

      <Box
        height="100vh"
        marginLeft={sidebarOpen ? theme.spacing(25) : theme.spacing(9)}
      >
        {children}
      </Box>

      <LoginDialog open={openLogin} onClose={() => setOpenLogin(false)} />
    </>
  );
}
