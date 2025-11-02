import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Avatar,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  Button,
  Tab,
  Tabs,
  useTheme,
} from '@mui/material';
import {
  CalendarMonth,
  LocalHospital,
  Description,
  Receipt,
  Edit,
  FileUpload,
} from '@mui/icons-material';

const TabPanel = ({ children, value, index, ...other }) => (
  <div
    role="tabpanel"
    hidden={value !== index}
    id={`patient-tabpanel-${index}`}
    aria-labelledby={`patient-tab-${index}`}
    {...other}
  >
    {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
  </div>
);

const PatientProfile = ({ patient }) => {
  const theme = useTheme();
  const [tabValue, setTabValue] = React.useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box>
      {/* Header Section */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 2,
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid item>
            <Avatar
              src={patient?.profileImage}
              alt={patient?.name}
              sx={{ width: 120, height: 120, border: '4px solid white' }}
            />
          </Grid>
          <Grid item xs={12} sm>
            <Typography variant="h4" gutterBottom>
              {patient?.name}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip
                label={`ID: ${patient?.id}`}
                size="small"
                sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)' }}
              />
              <Chip
                label={`Age: ${patient?.age}`}
                size="small"
                sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)' }}
              />
              <Chip
                label={`Blood Type: ${patient?.bloodType}`}
                size="small"
                sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)' }}
              />
            </Box>
          </Grid>
          <Grid item>
            <Button
              variant="contained"
              startIcon={<Edit />}
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.3)',
                },
              }}
            >
              Edit Profile
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Tabs Section */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="patient profile tabs">
          <Tab icon={<Description />} label="Overview" />
          <Tab icon={<CalendarMonth />} label="Appointments" />
          <Tab icon={<LocalHospital />} label="Medical History" />
          <Tab icon={<Receipt />} label="Billing" />
        </Tabs>
      </Box>

      {/* Overview Tab */}
      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                Personal Information
              </Typography>
              <List>
                <ListItem>
                  <ListItemText primary="Email" secondary={patient?.email} />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Phone" secondary={patient?.phone} />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Address" secondary={patient?.address} />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Emergency Contact"
                    secondary={`${patient?.emergencyContact?.name} (${patient?.emergencyContact?.relationship}): ${patient?.emergencyContact?.phone}`}
                  />
                </ListItem>
              </List>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                Medical Information
              </Typography>
              <List>
                <ListItem>
                  <ListItemText
                    primary="Allergies"
                    secondary={patient?.allergies?.join(', ') || 'None'}
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Current Medications"
                    secondary={patient?.medications?.join(', ') || 'None'}
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Chronic Conditions"
                    secondary={patient?.chronicConditions?.join(', ') || 'None'}
                  />
                </ListItem>
              </List>
            </Paper>
          </Grid>

          <Grid item xs={12}>
            <Paper sx={{ p: 3, borderRadius: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">
                  Documents
                </Typography>
                <Button startIcon={<FileUpload />} variant="outlined">
                  Upload Document
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              {patient?.documents?.length > 0 ? (
                <Grid container spacing={2}>
                  {patient.documents.map((doc) => (
                    <Grid item xs={12} sm={6} md={4} key={doc.id}>
                      <Paper
                        sx={{
                          p: 2,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          bgcolor: theme.palette.grey[50],
                        }}
                      >
                        <Description color="primary" />
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="subtitle2" noWrap>
                            {doc.name}
                          </Typography>
                          <Typography variant="caption" color="textSecondary">
                            {doc.date}
                          </Typography>
                        </Box>
                        <Button size="small">View</Button>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Typography color="textSecondary" align="center">
                  No documents uploaded yet
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      </TabPanel>

      {/* Other tabs can be implemented similarly */}
      <TabPanel value={tabValue} index={1}>
        {/* Appointments content */}
      </TabPanel>
      <TabPanel value={tabValue} index={2}>
        {/* Medical History content */}
      </TabPanel>
      <TabPanel value={tabValue} index={3}>
        {/* Billing content */}
      </TabPanel>
    </Box>
  );
};

export default PatientProfile;