// fills the medicines and prescribers collections with sample data
// Run w npm run seed
import mongoose from 'mongoose';
import '../db';
import Medicine from '../api/medicines/medicineModel';
import Prescriber from '../api/prescribers/prescriberModel';
import { medicines, prescribers } from './seedData';

const seedCollection = async (Model, data) => {
    const count = await Model.countDocuments();
    if (count > 0) {
        console.log(`${Model.modelName}: already has ${count} documents, skipped`);
        return;
    }
    await Model.insertMany(data);
    console.log(`${Model.modelName}: added ${data.length} documents`);
};

const seed = async () => {
    try {
        await seedCollection(Medicine, medicines);
        await seedCollection(Prescriber, prescribers);
    } catch (err) {
        console.error(`Seeding failed: ${err.message}`);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seed();