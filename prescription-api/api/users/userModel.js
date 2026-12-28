import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const Schema = mongoose.Schema;

const UserSchema = new Schema({
  username: {
    type: String,
    unique: true,
    required: [true, 'Username is required.'],
    trim: true,
    minlength: [3, 'Username must be at least 3 characters.'],
    maxlength: [30, 'Username must be 30 characters or fewer.']
  },
  password: { type: String, required: [true, 'Password is required.'] }
});

UserSchema.methods.comparePassword = async function (passw) {
  return await bcrypt.compare(passw, this.password);
};

UserSchema.statics.findByUserName = function (username) {
  return this.findOne({ username: username });
};

UserSchema.pre('save', async function () {
  const saltRounds = 12;
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, saltRounds);
  }
});

export default mongoose.model('User', UserSchema);