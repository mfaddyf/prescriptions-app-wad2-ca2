import { useState } from 'react';
import { Link } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPrescriptions, deletePrescription } from '../api/prescriptions-api';
import PrescriptionCard from '../components/PrescriptionCard';
import { Alert, Box, Button, CircularProgress, Container, Grid, MenuItem, TextField, Typography } from '@mui/material';

const PrescriptionsPage = () => {
  const [status, setStatus] = useState('All');
  const [errorMessage, setErrorMessage] = useState('');
  const queryClient = useQueryClient();

  // status is part of the key, so each filter is fetched and cached separately
  const { data: prescriptions, isPending, isError, error } = useQuery({
    queryKey: ['prescriptions', status],
    queryFn: () => getPrescriptions(status)
  });

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this prescription?')) return;
    setErrorMessage('');
    try {
      await deletePrescription(id);
      // the cached lists are out of date now, so fetch again
      queryClient.invalidateQueries({ queryKey: ['prescriptions'] });
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  return (
    <Container component="main" sx={{ pb: 6 }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2, mb: 3 }}>
        <Typography variant="h4" component="h1">Prescriptions</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            select
            size="small"
            label="Status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            sx={{ minWidth: 140 }}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Dispensed">Dispensed</MenuItem>
            <MenuItem value="Cancelled">Cancelled</MenuItem>
          </TextField>
          <Button variant="contained" component={Link} to="/prescriptions/add">Add new</Button>
        </Box>
      </Box>

      {isPending && <CircularProgress />}
      {isError && <Alert severity="error">{error.message}</Alert>}
      {errorMessage && <Alert severity="error" sx={{ mb: 2 }}>{errorMessage}</Alert>}
      {prescriptions?.length === 0 && <Typography>No prescriptions to show.</Typography>}

      <Grid container spacing={3}>
        {prescriptions?.map((prescription) => (
          <PrescriptionCard
            key={prescription._id}
            prescription={prescription}
            onDelete={handleDelete}
          />
        ))}
      </Grid>
    </Container>
  );
};

export default PrescriptionsPage;