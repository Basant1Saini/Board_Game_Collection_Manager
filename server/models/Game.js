import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    genre: { type: String, required: true },
    players: { type: Number, required: true },
    playTime: { type: Number, required: true }, // minutes
    rating: { type: Number, min: 1, max: 10 },
    status: {
      type: String,
      enum: ['owned', 'wishlist', 'played'],
      default: 'owned',
    },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Game', gameSchema);
