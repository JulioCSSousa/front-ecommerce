import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { AppBar, Toolbar, Box, Typography, Button } from '@mui/material';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import { getUserAuth, removeUserAuth } from '../../storage/AuthenticatorStorage';
import CanvaCartShop from '../utils/CanvaShopCart';
import Navbar from '../utils/Navbar';

export default function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeUserAuth();
    navigate('/login');
  };

  const isAuthenticated = !!getUserAuth()?.token;

  return (
    <>
      <AppBar position="static" className="store-header">
        <Toolbar className="store-toolbar">
          <Box className="store-brand" onClick={() => navigate('/')} aria-label="LarDoceAr - início">
            <Box className="store-brand-mark">
              <HomeOutlinedIcon />
            </Box>
            <Typography className="store-brand-name">LarDoceAr</Typography>
          </Box>

          <Box className="store-account">
            <Box className="store-login-controls">
              {isAuthenticated ? (
                <Button
                  onClick={handleLogout}
                  startIcon={<AccountCircleOutlinedIcon />}
                  className="store-login-button"
                >
                  Sair
                </Button>
              ) : (
                <>
                <Button
                  component={RouterLink}
                  to="/login"
                  startIcon={<AccountCircleOutlinedIcon />}
                  className="store-login-button"
                >
                  Entrar
                </Button>
                <Button
                  component={RouterLink}
                  to="/register"
                  className="store-register-button"
                >
                  Criar conta
                </Button>
                </>
              )}
            </Box>
            <Box className="store-cart-button">
              <CanvaCartShop />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Box className="store-navbar">
        <Navbar />
      </Box>
    </>
  );
}
