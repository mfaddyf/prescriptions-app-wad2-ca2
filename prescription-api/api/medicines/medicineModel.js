import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const MedicineSchema = new Schema({
  name: { type: String, required: true },
  generic_name: { type: String, required: true },
  strength: { type: String, required: true },
  form: { type: String, required: true },
  med_type: [String],
  script_only: { type: Boolean, default: true },
  price: { type: Number, min: 0, required: true }
});

export default mongoose.model('Medicine', MedicineSchema);