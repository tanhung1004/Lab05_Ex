import mongoose from 'mongoose';

const reelSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    player: {
      type: String,
      required: true,
      trim: true,
    },
    videoUrl: {
      type: String,
      required: true,
      trim: true,
    },
    endorsements: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true },
);

const Reel = mongoose.models.Reel ?? mongoose.model('Reel', reelSchema);

export default Reel;
