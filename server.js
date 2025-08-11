const express = require("express");
// import mongoose
const mongoose = require("mongoose");
//setup an express app
const app = express();

// connect to MongoDB using Mongoose
async function connectToMongoDB() {
  try {
    // wait for the mongodb to connect
    await mongoose.connect("mongodb://localhost:27017/netflix");
    console.log("MongoDB is connected");
  } catch (error) {
    console.log(error);
  }
}

// Trigger the connection with MongoDB
connectToMongoDB();

//setup root route
app.get("/", (req, res) => {
  res.send("happy coding!");
});

// routes for movies
app.get("/movies", async (req, res) => {
  const director = req.query.director;
  const genre = req.query.genre;
  const rating = req.query.rating;

  let filter = {};

  if (director) {
    filter.director = director;
  }

  if (genre) {
    filter.genre = genre;
  }

  if (rating) {
    filter.rating = { $gt: rating };
  }
  const movies = await Movie.find(filter);
  res.send(movies);
});

const movieSchema = new mongoose.Schema({
  title: String,
  director: String,
  release_year: Number,
  genre: String,
  rating: Number,
});

// GET /movies/:id - get a specific movie
app.get("/movies/:id", async (req, res) => {
  // retrieve id from params
  const id = req.params.id;
  // load the movie data based on id
  const movie = await Movie.findById(id);
  res.send(movie);
});

// create a Modal from the schema
const Movie = mongoose.model("Movie", movieSchema);

app.get("/tvshows", async (req, res) => {
  // const tvShow = await TvShow.find();
  // res.send(tvShow);
  const genre = req.query.genre;
  const rating = req.query.rating;
  const premiere_year = req.query.premiere_year;

  const filter = {};

  if (genre) {
    filter.genre = genre;
  }

  if (rating) {
    filter.rating = { $gt: rating };
  }

  if (premiere_year) {
    filter.premiere_year = { $gt: premiere_year };
  }

  const tvshows = await TvShow.find(filter);
  res.send(tvshows);
});

app.get("/tvshows/:id", async (req, res) => {
  const id = req.params.id;
  const tvshow = await TvShow.findById(id);
  res.send(tvshow);
});

const tvshowSchema = new mongoose.Schema({
  title: String,
  creator: String,
  premiere_year: Number,
  end_year: Number,
  seasons: Number,
  genre: String,
  rating: Number,
});

const TvShow = mongoose.model("TvShow", tvshowSchema);

//start the express server
app.listen(1122, () => {
  console.log("server is running at http://localhost:1122");
});
