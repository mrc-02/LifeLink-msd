import React from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  IconButton,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  useTheme,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useFormik, FieldArray, FormikProvider } from 'formik';
import * as Yup from 'yup';

const PrescriptionForm = ({ onSubmit, initialValues, patientInfo }) => {
  const theme = useTheme();

  const validationSchema = Yup.object({
    patientName: Yup.string().required('Patient name is required'),
    diagnosis: Yup.string().required('Diagnosis is required'),
    medications: Yup.array().of(
      Yup.object({
        name: Yup.string().required('Medication name is required'),
        dosage: Yup.string().required('Dosage is required'),
        frequency: Yup.string().required('Frequency is required'),
        duration: Yup.string().required('Duration is required'),
        instructions: Yup.string(),
      })
    ),
    tests: Yup.array().of(
      Yup.object({
        name: Yup.string().required('Test name is required'),
        instructions: Yup.string(),
      })
    ),
    notes: Yup.string(),
  });

  const formik = useFormik({
    initialValues: initialValues || {
      patientName: patientInfo?.name || '',
      diagnosis: '',
      medications: [
        {
          name: '',
          dosage: '',
          frequency: '',
          duration: '',
          instructions: '',
        },
      ],
      tests: [],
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
        p: 3,
        borderRadius: 2,
        border: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main }}>
        Create Prescription
      </Typography>

      <FormikProvider value={formik}>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={3}>
            {/* Patient Information */}
            <Grid item xs={12}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" gutterBottom>
                    Patient Information
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        name="patientName"
                        label="Patient Name"
                        value={formik.values.patientName}
                        onChange={formik.handleChange}
                        error={formik.touched.patientName && Boolean(formik.errors.patientName)}
                        helperText={formik.touched.patientName && formik.errors.patientName}
                        disabled={!!patientInfo}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        name="diagnosis"
                        label="Diagnosis"
                        multiline
                        rows={2}
                        value={formik.values.diagnosis}
                        onChange={formik.handleChange}
                        error={formik.touched.diagnosis && Boolean(formik.errors.diagnosis)}
                        helperText={formik.touched.diagnosis && formik.errors.diagnosis}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            {/* Medications */}
            <Grid item xs={12}>
              <Card variant="outlined">
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="subtitle1">
                      Medications
                    </Typography>
                    <Button
                      startIcon={<AddIcon />}
                      onClick={() => {
                        formik.setFieldValue('medications', [
                          ...formik.values.medications,
                          {
                            name: '',
                            dosage: '',
                            frequency: '',
                            duration: '',
                            instructions: '',
                          },
                        ]);
                      }}
                    >
                      Add Medication
                    </Button>
                  </Box>

                  <FieldArray
                    name="medications"
                    render={(arrayHelpers) => (
                      <div>
                        {formik.values.medications.map((medication, index) => (
                          <Box
                            key={index}
                            sx={{
                              p: 2,
                              mb: 2,
                              border: `1px solid ${theme.palette.divider}`,
                              borderRadius: 1,
                              position: 'relative',
                            }}
                          >
                            <IconButton
                              size="small"
                              sx={{
                                position: 'absolute',
                                right: 8,
                                top: 8,
                              }}
                              onClick={() => arrayHelpers.remove(index)}
                              disabled={formik.values.medications.length === 1}
                            >
                              <DeleteIcon />
                            </IconButton>

                            <Grid container spacing={2}>
                              <Grid item xs={12} sm={6}>
                                <TextField
                                  fullWidth
                                  name={`medications.${index}.name`}
                                  label="Medication Name"
                                  value={medication.name}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.medications?.[index]?.name &&
                                    Boolean(formik.errors.medications?.[index]?.name)
                                  }
                                  helperText={
                                    formik.touched.medications?.[index]?.name &&
                                    formik.errors.medications?.[index]?.name
                                  }
                                />
                              </Grid>
                              <Grid item xs={12} sm={6}>
                                <TextField
                                  fullWidth
                                  name={`medications.${index}.dosage`}
                                  label="Dosage"
                                  value={medication.dosage}
                                  onChange={formik.handleChange}
                                  error={
                                    formik.touched.medications?.[index]?.dosage &&
                                    Boolean(formik.errors.medications?.[index]?.dosage)
                                  }
                                  helperText={
                                    formik.touched.medications?.[index]?.dosage &&
                                    formik.errors.medications?.[index]?.dosage
                                  }
                                />
                              </Grid>
                              <Grid item xs={12} sm={6}>
                                <FormControl fullWidth>
                                  <InputLabel>Frequency</InputLabel>
                                  <Select
                                    name={`medications.${index}.frequency`}
                                    value={medication.frequency}
                                    onChange={formik.handleChange}
                                    label="Frequency"
                                  >
                                    <MenuItem value="once">Once daily</MenuItem>
                                    <MenuItem value="twice">Twice daily</MenuItem>
                                    <MenuItem value="thrice">Thrice daily</MenuItem>
                                    <MenuItem value="four">Four times daily</MenuItem>
                                    <MenuItem value="asNeeded">As needed</MenuItem>
                                  </Select>
                                </FormControl>
                              </Grid>
                              <Grid item xs={12} sm={6}>
                                <TextField
                                  fullWidth
                                  name={`medications.${index}.duration`}
                                  label="Duration"
                                  value={medication.duration}
                                  onChange={formik.handleChange}
                                  placeholder="e.g., 7 days, 2 weeks"
                                />
                              </Grid>
                              <Grid item xs={12}>
                                <TextField
                                  fullWidth
                                  name={`medications.${index}.instructions`}
                                  label="Special Instructions"
                                  multiline
                                  rows={2}
                                  value={medication.instructions}
                                  onChange={formik.handleChange}
                                  placeholder="e.g., Take with food, Avoid alcohol"
                                />
                              </Grid>
                            </Grid>
                          </Box>
                        ))}
                      </div>
                    )}
                  />
                </CardContent>
              </Card>
            </Grid>

            {/* Notes */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                name="notes"
                label="Additional Notes"
                multiline
                rows={4}
                value={formik.values.notes}
                onChange={formik.handleChange}
              />
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  variant="outlined"
                  onClick={() => formik.resetForm()}
                >
                  Reset
                </Button>
                <Button
                  variant="contained"
                  type="submit"
                  disabled={!formik.isValid || formik.isSubmitting}
                >
                  Generate Prescription
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </FormikProvider>
    </Paper>
  );
};

export default PrescriptionForm;