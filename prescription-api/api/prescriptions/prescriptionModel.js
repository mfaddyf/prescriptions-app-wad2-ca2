import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const PrescriptionSchema = new Schema({
  // references to documents in other collections
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  medicine_id: {
    type: Schema.Types.ObjectId,
    ref: 'Medicine',
    required: [true, 'Please choose a medicine.']
  },
  prescriber_id: {
    type: Schema.Types.ObjectId,
    ref: 'Prescriber',
    required: [true, 'Please choose a prescriber.']
  },

  dosage: { type: String, required: [true, 'Dosage is required.'], trim: true },
  instructions: {
    type: String,
    trim: true,
    maxlength: [200, 'Instructions must be 200 characters or fewer.']
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required.'],
    min: [1, 'Quantity must be at least 1.']
  },
  num_repeats: {
    type: Number,
    default: 0,
    min: [0, 'Repeats cannot be negative.'],
    max: [12, 'Repeats cannot be more than 12.']
  },
  status: {
    type: String,
    enum: {
      values: ['Pending', 'Dispensed', 'Cancelled'],
      message: 'Status must be Pending, Dispensed or Cancelled.'
    },
    default: 'Pending'
  },
  issue_date: { type: Date, required: [true, 'Issue date is required.'] },
  dispense_date: {
    type: Date,
    // Only required once the prescription has been dispensed
    required: [
      function () { return this.status === 'Dispensed'; },
      'Dispense date is required when the status is Dispensed.'
    ]
  }
}, { timestamps: true }); // adds createdAt and updatedAt

const wholeNumberValidator = (number) => Number.isInteger(number);

const notInFutureValidator = (date) => !date || date <= new Date();

// "this" is the prescription being saved, so two fields can be compared
function dispenseDateValidator(date) {
  return !date || !this.issue_date || date >= this.issue_date;
}

PrescriptionSchema.path('quantity').validate(wholeNumberValidator, 'Quantity must be a whole number.');
PrescriptionSchema.path('num_repeats').validate(wholeNumberValidator, 'Repeats must be a whole number.');
PrescriptionSchema.path('issue_date').validate(notInFutureValidator, 'Issue date cannot be in the future.');
PrescriptionSchema.path('dispense_date').validate(notInFutureValidator, 'Dispense date cannot be in the future.');
PrescriptionSchema.path('dispense_date').validate(dispenseDateValidator, 'Dispense date cannot be before the issue date.');

export default mongoose.model('Prescription', PrescriptionSchema);