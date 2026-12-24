import mongoose from 'mongoose';
import { TRACKER_STAGES } from '../config/constants.js';

const applicationTrackSchema = new mongoose.Schema(
  {
    opportunityId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    stage: {
      type: String,
      enum: TRACKER_STAGES,
      default: 'Saved',
      index: true,
    },
    notes: {
      type: String,
      default: '',
      trim: true,
      maxlength: 600,
    },
    appliedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

applicationTrackSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret._id?.toString?.() ?? ret.id;
    return ret;
  },
});

export default mongoose.model('ApplicationTrack', applicationTrackSchema);
