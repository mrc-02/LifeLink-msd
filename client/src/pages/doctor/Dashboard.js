import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Avatar,
  Card,
  CardHeader,
  CardContent,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Button,
  IconButton,
  Chip,
  useTheme,
} from '@mui/material';
import {
  PersonAdd,
  Today,
  TrendingUp,
  AccessTime,
  MoreVert,
  CheckCircle,
  Warning,
} from '@mui/icons-material';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const DoctorDashboard = () => {
  const theme = useTheme();

  // Sample data for charts
  const lineChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Patients',
        data: [12, 19, 15, 17, 14, 13, 16],
        borderColor: theme.palette.primary.main,
        tension: 0.4,
        fill: false,
      },
    ],
  };

  const barChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue',
        data: [4500, 5200, 4800, 5900, 6000, 5500],
        backgroundColor: theme.palette.secondary.main,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  // Sample appointments data
  const upcomingAppointments = [
    {
      id: 1,
      patient: 'Sarah Johnson',
      time: '10:00 AM',
      type: 'Regular Checkup',
      status: 'confirmed',
    },
    {
      id: 2,
      patient: 'Michael Brown',
      time: '11:30 AM',
      type: 'Follow-up',
      status: 'pending',
    },
    {
      id: 3,
      patient: 'Emma Wilson',
      time: '2:00 PM',
      type: 'Consultation',
      status: 'confirmed',
    },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Welcome back, Dr. Smith
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: 'flex',
              alignItems: 'center',
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              color: 'white',
              borderRadius: 2,
            }}
          >
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', mr: 2 }}>
              <PersonAdd />
            </Avatar>
            <Box>
              <Typography variant="h4">24</Typography>
              <Typography variant="subtitle2">New Patients</Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: 'flex',
              alignItems: 'center',
              background: `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.secondary.dark} 100%)`,
              color: 'white',
              borderRadius: 2,
            }}
          >
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', mr: 2 }}>
              <Today />
            </Avatar>
            <Box>
              <Typography variant="h4">8</Typography>
              <Typography variant="subtitle2">Today's Appointments</Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: 'flex',
              alignItems: 'center',
              background: `linear-gradient(135deg, #FF9800 0%, #F57C00 100%)`,
              color: 'white',
              borderRadius: 2,
            }}
          >
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', mr: 2 }}>
              <TrendingUp />
            </Avatar>
            <Box>
              <Typography variant="h4">92%</Typography>
              <Typography variant="subtitle2">Success Rate</Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: 'flex',
              alignItems: 'center',
              background: `linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)`,
              color: 'white',
              borderRadius: 2,
            }}
          >
            <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', mr: 2 }}>
              <AccessTime />
            </Avatar>
            <Box>
              <Typography variant="h4">5.2h</Typography>
              <Typography variant="subtitle2">Avg. Consultation Time</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts and Appointments */}
      <Grid container spacing={3}>
        {/* Patient Trend Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardHeader
              title="Patient Visits Trend"
              action={
                <IconButton>
                  <MoreVert />
                </IconButton>
              }
            />
            <CardContent>
              <Box sx={{ height: 300 }}>
                <Line data={lineChartData} options={chartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Upcoming Appointments */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardHeader
              title="Upcoming Appointments"
              action={
                <Button color="primary" size="small">
                  View All
                </Button>
              }
            />
            <CardContent>
              <List>
                {upcomingAppointments.map((appointment) => (
                  <ListItem
                    key={appointment.id}
                    secondaryAction={
                      <Chip
                        size="small"
                        icon={appointment.status === 'confirmed' ? <CheckCircle /> : <Warning />}
                        label={appointment.status}
                        color={appointment.status === 'confirmed' ? 'success' : 'warning'}
                      />
                    }
                    sx={{ px: 0 }}
                  >
                    <ListItemAvatar>
                      <Avatar src={`/assets/avatars/${appointment.id}.jpg`} />
                    </ListItemAvatar>
                    <ListItemText
                      primary={appointment.patient}
                      secondary={`${appointment.time} - ${appointment.type}`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Revenue Chart */}
        <Grid item xs={12}>
          <Card>
            <CardHeader
              title="Revenue Overview"
              action={
                <IconButton>
                  <MoreVert />
                </IconButton>
              }
            />
            <CardContent>
              <Box sx={{ height: 300 }}>
                <Bar data={barChartData} options={chartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DoctorDashboard;