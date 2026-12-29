import express from 'express';
import Prescriber from './prescriberModel';
import asyncHandler from 'express-async-handler';

const router = express.Router();

// get all prescribers (used to fill the dropdown in the form)
router.get('/', asyncHandler(async (req, res) => {
    const prescribers = await Prescriber.find().sort('name');
    res.status(200).json(prescribers);
}));

export default router;