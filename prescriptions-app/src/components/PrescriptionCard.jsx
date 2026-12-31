import { Link } from 'react-router';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import StatusChip from './StatusChip';
import { formatDate } from '../formatDate';

const PrescriptionCard = ({ prescription, onDelete }) => {
    return (
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardHeader
                    title={prescription.medicine_id?.name}
                    subheader={`${prescription.medicine_id?.generic_name} ${prescription.medicine_id?.strength}`}
                    action={<StatusChip status={prescription.status} />}
                />

                <CardContent sx={{ flexGrow: 1 }}>
                    <Typography>{prescription.dosage}</Typography>
                    <Typography variant="body2" color="text.secondary">
                        {prescription.prescriber_id?.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Issued {formatDate(prescription.issue_date)}
                    </Typography>
                </CardContent>

                <CardActions>
                    <Button size="small" component={Link} to={`/prescriptions/${prescription._id}`}>
                        Details
                    </Button>
                    <Button size="small" component={Link} to={`/prescriptions/${prescription._id}/edit`}>
                        Edit
                    </Button>
                    <Button size="small" color="error" onClick={() => onDelete(prescription._id)}>
                        Delete
                    </Button>
                </CardActions>
            </Card>
        </Grid>
    );
};

export default PrescriptionCard;