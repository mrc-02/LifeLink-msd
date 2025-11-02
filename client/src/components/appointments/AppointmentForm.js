import React from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  useTheme,
  FormHelperText,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const AppointmentForm = ({ onSubmit, initialValues, doctors = [], isEditing = false }) => {
  const theme = useTheme();

  const validationSchema = Yup.object({
    patientName: Yup.string().required('Patient name is required'),
    doctorId: Yup.string().required('Doctor is required'),
    appointmentDate: Yup.date()
      .required('Date is required')
      .min(new Date(), 'Date cannot be in the past'),
    appointmentTime: Yup.date().required('Time is required'),
    appointmentType: Yup.string().required('Appointment type is required'),
    reason: Yup.string().required('Reason is required'),
    notes: Yup.string(),
  });

  const formik = useFormik({
    initialValues: initialValues || {
      patientName: '',
      doctorId: '',
      appointmentDate: null,
      appointmentTime: null,
      appointmentType: '',
      reason: '',
      notes: '',
    },
    validationSchema,
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        borderRadius: 2,
        border: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Typography variant="h6" gutterBottom>
        {isEditing ? 'Edit Appointment' : 'Schedule New Appointment'}
      </Typography>

      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="patientName"
              name="patientName"
              label="Patient Name"
              value={formik.values.patientName}
              onChange={formik.handleChange}
              error={formik.touched.patientName && Boolean(formik.errors.patientName)}
              helperText={formik.touched.patientName && formik.errors.patientName}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={formik.touched.doctorId && Boolean(formik.errors.doctorId)}>
              <InputLabel>Select Doctor</InputLabel>
              <Select
                id="doctorId"
                name="doctorId"
                value={formik.values.doctorId}
                onChange={formik.handleChange}
                label="Select Doctor"
              >
                {doctors.map((doctor) => (
                  <MenuItem key={doctor.id} value={doctor.id}>
                    Dr. {doctor.name} - {doctor.specialization}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.doctorId && formik.errors.doctorId && (
                <FormHelperText>{formik.errors.doctorId}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Appointment Date"
                value={formik.values.appointmentDate}
                onChange={(value) => formik.setFieldValue('appointmentDate', value)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    fullWidth
                    error={formik.touched.appointmentDate && Boolean(formik.errors.appointmentDate)}
                    helperText={formik.touched.appointmentDate && formik.errors.appointmentDate}
                  />
                )}
                minDate={new Date()}
              />
            </LocalizationProvider>
          </Grid>

          <Grid item xs={12} sm={6}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <TimePicker
                label="Appointment Time"
                value={formik.values.appointmentTime}
                onChange={(value) => formik.setFieldValue('appointmentTime', value)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    fullWidth
                    error={formik.touched.appointmentTime && Boolean(formik.errors.appointmentTime)}
                    helperText={formik.touched.appointmentTime && formik.errors.appointmentTime}
                  />
                )}
              />
            </LocalizationProvider>
          </Grid>

          <Grid item xs={12}>
            <FormControl fullWidth error={formik.touched.appointmentType && Boolean(formik.errors.appointmentType)}>
              <InputLabel>Appointment Type</InputLabel>
              <Select
                id="appointmentType"
                name="appointmentType"
                value={formik.values.appointmentType}
                onChange={formik.handleChange}
                label="Appointment Type"
              >
                <MenuItem value="regular">Regular Checkup</MenuItem>
                <MenuItem value="followup">Follow-up</MenuItem>
                <MenuItem value="emergency">Emergency</MenuItem>
                <MenuItem value="consultation">Consultation</MenuItem>
                <MenuItem value="procedure">Procedure</MenuItem>
              </Select>
              {formik.touched.appointmentType && formik.errors.appointmentType && (
                <FormHelperText>{formik.errors.appointmentType}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              id="reason"
              name="reason"
              label="Reason for Visit"
              multiline
              rows={2}
              value={formik.values.reason}
              onChange={formik.handleChange}
              error={formik.touched.reason && Boolean(formik.errors.reason)}
              helperText={formik.touched.reason && formik.errors.reason}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              id="notes"
              name="notes"
              label="Additional Notes"
              multiline
              rows={3}
              value={formik.values.notes}
              onChange={formik.handleChange}
              error={formik.touched.notes && Boolean(formik.errors.notes)}
              helperText={formik.touched.notes && formik.errors.notes}
            />
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => formik.resetForm()}
              >
                Reset
              </Button>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                disabled={!formik.isValid || formik.isSubmitting}
              >
                {isEditing ? 'Update Appointment' : 'Schedule Appointment'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default AppointmentForm;