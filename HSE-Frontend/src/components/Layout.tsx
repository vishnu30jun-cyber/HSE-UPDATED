import React, { useState } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Divider,
  Typography,
  Stack,
} from '@mui/material';
import {
  Dashboard,
  WarningAmber,
  BuildCircle,
  RemoveRedEye,
  School,
  FactCheck,
  ExitToApp,
  Menu as MenuIcon,
  Visibility,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const menuItems = [
    { label: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
    { label: 'Incidents', icon: <WarningAmber />, path: '/incidents' },
    { label: 'CAPA', icon: <BuildCircle />, path: '/capas' },
    { label: 'Observations', icon: <RemoveRedEye />, path: '/observations' },
    { label: 'UC / UA / Near Miss', icon: <Visibility />, path: '/uc-ua' },
    { label: 'Training', icon: <School />, path: '/trainings' },
    { label: 'HIRA', icon: <FactCheck />, path: '/hiras' },
    { label: 'Audit', icon: <FactCheck />, path: '/audits' },
  ];

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  const drawerContent = (
    <Box sx={{ width: 280, height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      {/* Logo Section */}
      <Box
        sx={{
          p: 3,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          textAlign: 'center',
        }}
      >
        <Box
          sx={{
            fontSize: 28,
            fontWeight: 'bold',
            mb: 0.5,
            letterSpacing: '-0.5px',
          }}
        >
          HSE
        </Box>
        <Typography variant="body2" sx={{ opacity: 0.8, fontSize: '11px', letterSpacing: '0.5px' }}>
          Management System
        </Typography>
      </Box>

      <Divider />

      {/* Menu Items */}
      <List sx={{ flex: 1, p: 1 }}>
        {menuItems.map(item => (
          <ListItemButton
            key={item.path}
            onClick={() => {
              navigate(item.path);
              setMobileOpen(false);
            }}
            sx={{
              mb: 0.5,
              borderRadius: 1.5,
              backgroundColor: isActive(item.path) ? '#667eea15' : 'transparent',
              borderLeft: isActive(item.path) ? '4px solid #667eea' : 'none',
              pl: isActive(item.path) ? 2 : 2,
              color: isActive(item.path) ? '#667eea' : 'text.primary',
              transition: 'all 0.2s ease',
              '&:hover': {
                backgroundColor: '#667eea10',
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: isActive(item.path) ? '#667eea' : 'inherit',
                minWidth: 40,
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{
                sx: {
                  fontSize: '14px',
                  fontWeight: isActive(item.path) ? 600 : 500,
                },
              }}
            />
          </ListItemButton>
        ))}
      </List>

      <Divider />

      {/* User Info */}
      <Box sx={{ p: 2 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Avatar
            sx={{
              width: 36,
              height: 36,
              backgroundColor: '#667eea',
              fontSize: '14px',
              fontWeight: 600,
            }}
          >
            {user?.firstName?.charAt(0).toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '12px' }}>
              {user?.firstName} {user?.lastName}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '11px' }}>
              {user?.role}
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f7fa' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: 1300,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 2px 8px rgba(102, 126, 234, 0.1)',
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }}>
            <Typography
              variant="h6"
              sx={{
                margin: 0,
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: '-0.5px',
              }}
            >
              HSE Management
            </Typography>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <IconButton size="small" color="inherit" onClick={handleProfileClick}>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                {user?.firstName?.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>
          </Stack>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <MenuItem disabled>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {user?.firstName} {user?.lastName}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {user?.email}
                </Typography>
              </Box>
            </MenuItem>
            <MenuItem disabled>
              <Typography variant="caption">{user?.role}</Typography>
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <ExitToApp sx={{ mr: 1, fontSize: 18 }} />
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
        <Drawer anchor="left" open={mobileOpen} onClose={handleDrawerToggle}>
          {drawerContent}
        </Drawer>
      </Box>

      {/* Desktop Drawer */}
      <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
        <Drawer
          variant="permanent"
          sx={{
            width: 280,
            '& .MuiDrawer-paper': {
              width: 280,
              boxSizing: 'border-box',
              backgroundColor: '#fff',
              border: '1px solid #e0e0e0',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          mt: 8,
          backgroundColor: '#f5f7fa',
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
