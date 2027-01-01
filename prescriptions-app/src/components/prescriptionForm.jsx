import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getMedicines, getPrescribers } from '../api/prescriptions-api';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

const emptyForm = {
    medicine_id: '',
    prescriber_id: '',
    dosage: '',
    instructions: '',
    quantity: 1,
    num_repeats: 0,
    status: 'Pending',
    issue_date: '',
    dispense_date: ''
};

// used by both the add page and the edit page rather than m,aking two different versions
// initialValues fills in the form when editing. onSubmit is what to do with the finished form
const PrescriptionForm = ({ initialValues = emptyForm, onSubmit, buttonText }) => {
    const [form, setForm] = useState(initialValues);
    const [errorMessage, setErrorMessage] = useState('');
    const [saving, setSaving] = useState(false);

    const medicines = useQuery({ queryKey: ['medicines'], queryFn: getMedicines });
    const prescribers = useQuery({ queryKey: ['prescribers'], queryFn: getPrescribers });

    // one handler for every field = the name of the input matches the key in the form object
    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrorMessage('');
        setSaving(true);
        try {
            // Only a dispensed prescription has a dispense date
            const dispense_date = form.status === 'Dispensed' ? form.dispense_date : null;
            await onSubmit({ ...form, dispense_date });
        } catch (error) {
            setErrorMessage(error.message); // eg a validation message from the api etc ??
            setSaving(false);
        }
    };

    if (medicines.isPending || prescribers.isPending) return <CircularProgress />;
    if (medicines.isError) return <Alert severity="error">{medicines.error.message}</Alert>;
    if (prescribers.isError) return <Alert severity="error">{prescribers.error.message}</Alert>;

    return (
        <Stack component="form" spacing={2} onSubmit={handleSubmit}>
            <TextField select required name="medicine_id" label="Medicine" value={form.medicine_id} onChange={handleChange}>
                {medicines.data.map((medicine) => (
                    <MenuItem key={medicine._id} value={medicine._id}>
                        {medicine.name} ({medicine.generic_name} {medicine.strength} {medicine.form})
                    </MenuItem>
                ))}
            </TextField>

            <TextField select required name="prescriber_id" label="Prescriber" value={form.prescriber_id} onChange={handleChange}>
                {prescribers.data.map((prescriber) => (
                    <MenuItem key={prescriber._id} value={prescriber._id}>
                        {prescriber.name}, {prescriber.practice_name}
                    </MenuItem>
                ))}
            </TextField>

            <TextField required name="dosage" label="Dosage" placeholder="e.g. One tablet twice daily" value={form.dosage} onChange={handleChange} />

            <TextField multiline rows={3} name="instructions" label="Instructions" value={form.instructions} onChange={handleChange} />

            <TextField required type="number" name="quantity" label="Quantity" value={form.quantity} onChange={handleChange} />

            <TextField required type="number" name="num_repeats" label="Repeats remaining" value={form.num_repeats} onChange={handleChange} />

            <TextField
                required
                type="date"
                name="issue_date"
                label="Issue date"
                slotProps={{ inputLabel: { shrink: true } }}
                value={form.issue_date}
                onChange={handleChange}
            />

            <TextField select name="status" label="Status" value={form.status} onChange={handleChange}>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Dispensed">Dispensed</MenuItem>
                <MenuItem value="Cancelled">Cancelled</MenuItem>
            </TextField>

            {form.status === 'Dispensed' && (
                <TextField
                    required
                    type="date"
                    name="dispense_date"
                    label="Dispense date"
                    slotProps={{ inputLabel: { shrink: true } }}
                    value={form.dispense_date}
                    onChange={handleChange}
                />
            )}

            {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

            <Button type="submit" variant="contained" disabled={saving}>
                {buttonText}
            </Button>
        </Stack>
    );
};

export default PrescriptionForm;