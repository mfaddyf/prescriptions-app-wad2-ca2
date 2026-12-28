import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PrescriberSchema = new Schema({
  name: { type: String, required: true },
  imc_num: { type: String, required: true },
  practice_name: { type: String, required: true },
  practice_address: String,
  contact: String
});

export default mongoose.model('Prescriber', PrescriberSchema);