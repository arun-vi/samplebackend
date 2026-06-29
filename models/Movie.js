import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Movie title is required"],
      trim: true,
    },
    director: {
      type: String,
      trim: true,
    },
    genre: {
      type: String,
      trim: true,
    },
    releaseYear: {
      type: Number,
      min: [1888, "Year must be 1888 or later"],
      max: [new Date().getFullYear(), "Year cannot be in the future"],
    },
    rating: {
      type: Number,
      min: [0, "Rating must be at least 0"],
      max: [10, "Rating cannot exceed 10"],
      default: 0,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;