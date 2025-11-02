import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Link,
  Alert,
  Container,
  useTheme,
  Avatar,
} from '@mui/material';
import { LockReset } from '@mui/icons-material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import AuthService from '../../services/auth.service';

const ResetPassword = () => {
  const theme = useTheme();
  const { token } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isTokenValid, setIsTokenValid] = useState(true);

  useEffect(() => {
    const validateToken = async () => {
      try {
        await AuthService.validateResetToken(token);
      } catch (err) {
        setIsTokenValid(false);
        setError('This password reset link is invalid or has expired.');
      }
    };
    validateToken();
  }, [token]);

  const formik = useFormik({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    validationSchema: Yup.object({
      password: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
          'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
        )
        .required('Password is required'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Confirm Password is required'),
    }),
    onSubmit: async (values) => {
      try {
        setError('');
        await AuthService.resetPassword(token, values.password);
        toast.success('Password successfully reset!');
        navigate('/login');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to reset password');
      }
    },
  });

  if (!isTokenValid) {
    return (
      <Container maxWidth="sm">
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            py: 12,
          }}
        >
          <Paper
            elevation={4}
            sx={{
              p: 4,
              borderRadius: 2,
              textAlign: 'center',
            }}
          >
            <Typography variant="h6" color="error" gutterBottom>
              Invalid Reset Link
            </Typography>
            <Typography variant="body1" paragraph>
              This password reset link is invalid or has expired.
            </Typography>
            <Button
              component={RouterLink}
              to="/forgot-password"
              variant="contained"
              color="primary"
            >
              Request New Reset Link
            </Button>
          </Paper>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          py: 12,
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 2,
            bgcolor: 'background.paper',
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Avatar
              sx={{
                margin: '0 auto',
                bgcolor: theme.palette.primary.main,
                width: 56,
                height: 56,
              }}
            >
              <LockReset />
            </Avatar>
            <Typography variant="h5" component="h1" sx={{ mt: 2 }}>
              Reset Your Password
            </Typography>
            <Typography color="textSecondary" sx={{ mt: 1 }}>
              Enter your new password below
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={formik.handleSubmit}>
            <TextField
              fullWidth
              id="password"
              name="password"
              label="New Password"
              type="password"
              variant="outlined"
              margin="normal"
              autoComplete="new-password"
              value={formik.values.password}
              onChange={formik.handleChange}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
            />

            <TextField
              fullWidth
              id="confirmPassword"
              name="confirmPassword"
              label="Confirm New Password"
              type="password"
              variant="outlined"
              margin="normal"
              autoComplete="new-password"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              error={
                formik.touched.confirmPassword &&
                Boolean(formik.errors.confirmPassword)
              }
              helperText={
                formik.touched.confirmPassword && formik.errors.confirmPassword
              }
            />

            <Button
              fullWidth
              size="large"
              type="submit"
              variant="contained"
              color="primary"
              sx={{ mt: 3, mb: 2 }}
              disabled={formik.isSubmitting}
            >
              Reset Password
            </Button>

            <Box sx={{ textAlign: 'center' }}>
              <Link
                component={RouterLink}
                to="/login"
                variant="body2"
                color="primary"
              >
                Return to Login
              </Link>
            </Box>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

export default ResetPassword;