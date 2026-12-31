import Chip from '@mui/material/Chip';

const chipColours = {
    Pending: 'warning',
    Dispensed: 'success',
    Cancelled: 'default'
};

const StatusChip = (props) => (
    <Chip label={props.status} color={chipColours[props.status]} size="small" />
);

export default StatusChip;