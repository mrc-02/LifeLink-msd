import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Grid, Paper, Typography, useTheme } from '@mui/material';

const AuthLayout = () => {
  const theme = useTheme();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: theme.palette.background.default, display: 'flex', alignItems: 'center' }}>
      <Grid container justifyContent="center" sx={{ px: 2 }}>
        <Grid item xs={12} md={8} lg={6}>
          <Paper elevation={6} sx={{ display: 'flex', borderRadius: 3, overflow: 'hidden' }}>
            <Box sx={{ flex: 1, display: { xs: 'none', md: 'block' }, bgcolor: 'transparent' }}>
              <img
                src="/assets/images/auth-illustration.svg"
                alt="Auth Illustration"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Box>

            <Box sx={{ flex: 1, p: { xs: 3, md: 6 }, minWidth: 320 }}>
              <Box sx={{ mb: 2 }}>
                <img src="/logo.svg" alt="LifeLink" style={{ height: 44 }} />
                <Typography variant="h5" sx={{ mt: 2, fontWeight: 600 }}>
                  Welcome to LifeLink
                </Typography>
                <Typography color="textSecondary" sx={{ mt: 1 }}>
                  Secure patient data, fast workflows. Sign in to continue.
                </Typography>
              </Box>

              <Outlet />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AuthLayout;
