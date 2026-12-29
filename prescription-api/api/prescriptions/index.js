import express from 'express';
import Prescription from './prescriptionModel';
import asyncHandler from 'express-async-handler';

const router = express.Router();

// every query below includes userid, so users can only reach their own prescriptions

// get the user's prescriptions, with an optional filter e.g. /api/prescriptions?status=Pending
router.get('/', asyncHandler(async (req, res) => {
    const filter = { userId: req.user._id };
    if (req.query.status) filter.status = req.query.status;

    // populate swaps each referenced id for the document it points to
    const prescriptions = await Prescription.find(filter)
        .populate('medicine_id')
        .populate('prescriber_id')
        .sort('-issue_date');
    res.status(200).json(prescriptions);
}));

// get one prescription
router.get('/:id', asyncHandler(async (req, res) => {
    const prescription = await Prescription.findOne({ _id: req.params.id, userId: req.user._id })
        .populate('medicine_id')
        .populate('prescriber_id');
    if (!prescription) {
        return res.status(404).json({ success: false, msg: 'Unable to find prescription.' });
    }
    res.status(200).json(prescription);
}));

// create a prescription
router.post('/', asyncHandler(async (req, res) => {
    // userid comes from the token, never from the request body
    const prescription = await Prescription.create({ ...req.body, userId: req.user._id });
    res.status(201).json(prescription);
}));

// update a prescription
router.put('/:id', asyncHandler(async (req, res) => {
    const prescription = await Prescription.findOne({ _id: req.params.id, userId: req.user._id });
    if (!prescription) {
        return res.status(404).json({ success: false, msg: 'Unable to find prescription.' });
    }
    // set + save (instead of updateOne) makes Mongoose run all the validators
    prescription.set({ ...req.body, _id: prescription._id, userId: req.user._id });
    await prescription.save();
    res.status(200).json(prescription);
}));

// delete a prescription
router.delete('/:id', asyncHandler(async (req, res) => {
    const result = await Prescription.deleteOne({ _id: req.params.id, userId: req.user._id });
    if (!result.deletedCount) {
        return res.status(404).json({ success: false, msg: 'Unable to find prescription.' });
    }
    res.status(204).end();
}));

export default router;