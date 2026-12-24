import mongoose from 'mongoose';
import {
  CURRENCIES,
  DOMAINS,
  OPPORTUNITY_TYPES,
  WORK_MODES,
} from '../config/constants.js';

const opportunitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Role title is required'],
      trim: true,
      maxlength: 120,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: 80,
    },
    type: {
      type: String,
      enum: OPPORTUNITY_TYPES,
      default: 'Internship',
      index: true,
    },
    workMode: {
      type: String,
      enum: WORK_MODES,
      default: 'Hybrid',
      index: true,
    },
    domain: {
      type: String,
      enum: DOMAINS,
      default: 'Software',
      index: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      maxlength: 100,
    },
    compensationLabel: {
      type: String,
      default: 'Disclosed during process',
      trim: true,
      maxlength: 60,
    },
    compensationValue: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },
    currency: {
      type: String,
      enum: CURRENCIES,
      default: 'INR',
    },
    batches: {
      type: [String],
      default: [],
    },
    deadline: {
      type: Date,
      default: null,
      index: true,
    },
    applyUrl: {
      type: String,
      required: [true, 'Application URL is required'],
      trim: true,
      maxlength: 500,
    },
    sourceNote: {
      type: String,
      default: '',
      trim: true,
      maxlength: 240,
    },
    summary: {
      type: String,
      required: [true, 'Summary is required'],
      trim: true,
      maxlength: 320,
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    requirements: {
      type: [String],
      default: [],
    },
    perks: {
      type: [String],
      default: [],
    },
    tags: {
      type: [String],
      default: [],
    },
    verified: {
      type: Boolean,
      default: false,
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    helpfulCount: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },
    sharedBy: {
      type: String,
      default: 'K Yaswanth Reddy',
      trim: true,
      maxlength: 80,
    },
  },
  {
    timestamps: true,
  }
);

opportunitySchema.index({ createdAt: -1, type: 1 });
opportunitySchema.index({ title: 'text', company: 'text', summary: 'text', tags: 'text' });

opportunitySchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret._id?.toString?.() ?? ret.id;
    return ret;
  },
});

export default mongoose.model('Opportunity', opportunitySchema);
