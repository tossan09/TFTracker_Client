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
} from "../tablesComponents/styledIcons.js";

export default function Sidebar({ children }) {
  const theme = useTheme();

  const [open, setOpen] = React.useState(true);
  const handleClick = () => {
    setOpen(!open);
  };

  return (
    <>
      <Drawer open={true} variant="persistent">
        <Box
          width={theme.spacing(24)}
          height="100%"
          display="flex"
          flexDirection="column"
        >
          <Box
            width="100%"
            height={theme.spacing(20)}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Avatar
              sx={{ height: theme.spacing(12), width: theme.spacing(12) }}
              src="public/zoe.webp"
            />
          </Box>
          <Box
            width="100%"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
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
          </Box>

          <Divider />

          <Box flex={1}>
            <List component="nav">
              <ListItemButton component={Link} to="/">
                <ListItemIcon>
                  <HomeIcon />
                </ListItemIcon>
                <ListItemText primary="Home" />
              </ListItemButton>

              <ListItemButton onClick={handleClick}>
                <ListItemIcon>
                  <MatchIcon />
                </ListItemIcon>
                <ListItemText primary="Match" />
                {open ? <ExpandLess /> : <ExpandMore />}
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
                    <ListItemText primary="Full Match" />
                  </ListItemButton>
                </List>
              </Collapse>
            </List>

            <ListItemButton component={Link} to="/comps">
              <ListItemIcon>
                <CompsIcon />
              </ListItemIcon>
              <ListItemText primary="Comps" />
            </ListItemButton>

            <ListItemButton component={Link} to="/patch">
              <ListItemIcon>
                <PatchSetIcon />
              </ListItemIcon>
              <ListItemText primary="Patch Set" />
            </ListItemButton>

            <ListItemButton component={Link} to="/tournament">
              <ListItemIcon>
                <TournamentIcon />
              </ListItemIcon>
              <ListItemText primary="Tournament" />
            </ListItemButton>
          </Box>
        </Box>
      </Drawer>

      <Box height="100vh" marginLeft={theme.spacing(25)}>
        {children}
      </Box>
    </>
  );
}
