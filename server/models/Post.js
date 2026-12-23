import mongoose from 'mongoose';

const CATEGORIES = [
  'Web Dev',
  'AI & ML',
  'Cloud',
  'Open Source',
  'Tools',
  'Career',
];

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 140,
    },
    summary: {
      type: String,
      required: [true, 'Summary is required'],
      trim: true,
      maxlength: 280,
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: CATEGORIES,
      default: 'Web Dev',
    },
    tags: {
      type: [String],
      default: [],
    },
    author: {
      type: String,
      default: 'K Yaswanth Reddy',
      trim: true,
    },
    link: {
      type: String,
      default: '',
      trim: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    likes: {
      type: Number,
      default: 0,
      min: 0,
    },
    readTime: {
      type: String,
      default: '2 min read',
    },
  },
  {
    timestamps: true,
  }
);

postSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret._id?.toString?.() ?? ret.id;
    return ret;
  },
});

export { CATEGORIES };
export default mongoose.model('Post', postSchema);
