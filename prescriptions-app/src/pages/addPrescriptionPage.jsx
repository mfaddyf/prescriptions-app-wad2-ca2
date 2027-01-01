import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { addPrescription } from '../api/prescriptions-api';
import PrescriptionForm from '../components/PrescriptionForm';
import { Container, Typography } from '@mui/material';

const AddPrescriptionPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleAdd = async (form) => {
    await addPrescription(form);
    // cached lists are out of date now, so fetch them again , also done somewhere else ???
    queryClient.invalidateQueries({ queryKey: ['prescriptions'] });
    navigate('/prescriptions');
  };

  return (
    <Container component="main" maxWidth="sm" sx={{ pb: 6 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 3 }}>Add a prescription</Typography>
      <PrescriptionForm onSubmit={handleAdd} buttonText="Add prescription" />
    </Container>
  );
};

export default AddPrescriptionPage;