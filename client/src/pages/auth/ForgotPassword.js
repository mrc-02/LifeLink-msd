import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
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
} from '@mui/material';
import { Email } from '@mui/icons-material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import AuthService from '../../services/auth.service';

const ForgotPassword = () => {
  const theme = useTheme();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
    }),
    onSubmit: async (values) => {
      try {
        setError('');
        await AuthService.requestPasswordReset(values.email);
        setIsSubmitted(true);
        toast.success('If your email exists in our system, you will receive reset instructions.');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to process request');
      }
    },
  });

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
              <Email />
            </Avatar>
            <Typography variant="h5" component="h1" sx={{ mt: 2 }}>
              Reset Password
            </Typography>
            <Typography color="textSecondary" sx={{ mt: 1 }}>
              Enter your email to receive password reset instructions
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {isSubmitted ? (
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body1" color="success.main" paragraph>
                We've sent reset instructions to your email address.
              </Typography>
              <Typography variant="body2" color="textSecondary" paragraph>
                Please check your inbox and follow the instructions.
                If you don't see the email, check your spam folder.
              </Typography>
              <Button
                component={RouterLink}
                to="/login"
                variant="outlined"
                color="primary"
                sx={{ mt: 2 }}
              >
                Return to Login
              </Button>
            </Box>
          ) : (
            <form onSubmit={formik.handleSubmit}>
              <TextField
                fullWidth
                id="email"
                name="email"
                label="Email Address"
                variant="outlined"
                margin="normal"
                autoComplete="email"
                autoFocus
                value={formik.values.email}
                onChange={formik.handleChange}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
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
                Send Reset Instructions
              </Button>

              <Box sx={{ textAlign: 'center' }}>
                <Link
                  component={RouterLink}
                  to="/login"
                  variant="body2"
                  color="primary"
                >
                  Remember your password? Sign In
                </Link>
              </Box>
            </form>
          )}
        </Paper>
      </Box>
    </Container>
  );
};

export default ForgotPassword;