import express from 'express';
import Medicine from './medicineModel';
import asyncHandler from 'express-async-handler';

const router = express.Router();

// get all medicines (used to fill the dropdown in the form)
router.get('/', asyncHandler(async (req, res) => {
    const medicines = await Medicine.find().sort('name');
    res.status(200).json(medicines);
}));

export default router;