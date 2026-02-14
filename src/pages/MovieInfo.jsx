import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function MovieInfo() {
  const [movieItem, setMovieItem] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const nav = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    doApi();
  }, [id]);

  const doApi = async () => {
    const url = `https://www.omdbapi.com/?i=${id}&apikey=5a292f28&plot=full`;
    try {
      setLoading(true);
      setErrorMsg("");
      const { data } = await axios.get(url);

      if (data.Response === "False") {
        setMovieItem({});
        setErrorMsg(data.Error || "Movie not found");
      } else {
        setMovieItem(data);
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
      setMovieItem({});
      setErrorMsg("Something went wrong, try again");
      setLoading(false);
    }
  };

  return (
    <div className="container text-center py-4">
      {loading ? (
        <h3>Loading...</h3>
      ) : errorMsg ? (
        <>
          <h5 className="text-danger">{errorMsg}</h5>
          <button className="moreInfoBtn mt-2" onClick={() => nav(-1)}>
            Back
          </button>
        </>
      ) : (
        <>
          {movieItem.Poster && movieItem.Poster !== "N/A" && (
            <img
              src={movieItem.Poster}
              alt={movieItem.Title}
              className="d-block mx-auto mb-3"
              style={{ width: 220, height: "auto" }}
            />
          )}

          <h2 className="fw-bold display-5">{movieItem.Title}</h2>

          <div className="mb-2">
            <b>IMDB Rating:</b> {movieItem.imdbRating}
          </div>

          <div className="mb-2">
            <b>Actors:</b> {movieItem.Actors}
          </div>

          <div className="mb-3">
            <b>Plot:</b> {movieItem.Plot}
          </div>

          <button className="moreInfoBtn" onClick={() => nav(-1)}>
            Back
          </button>
        </>
      )}
    </div>
  );
}
