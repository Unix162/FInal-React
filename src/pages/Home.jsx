import axios from "axios";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MovieItem from "../components/MovieItem";
import SearchMovie from "../components/SearchMovie";

export default function Home() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [query] = useSearchParams();

  const searchQ = query.get("s") || "black";

  useEffect(() => {
    doApi();
  }, [searchQ]);

  const doApi = async () => {
    const url = `https://www.omdbapi.com/?s=${encodeURIComponent(
      searchQ
    )}&apikey=5a292f28`;

    try {
      setLoading(true);
      setErrorMsg("");
      setList([]);

      const { data } = await axios.get(url);

      if (data.Response === "False") {
        setList([]);
        setErrorMsg(data.Error || "No results");
      } else {
        setList(data.Search || []);
      }
    } catch (error) {
      console.log(error);
      setList([]);
      setErrorMsg("Something went wrong, try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid p-0">
      <div className="strip">
        <h1>רשימת סרטים</h1>
      </div>

      <div className="container">
        <SearchMovie />

        {loading && <h3>Loading...</h3>}

        {errorMsg && <h5 className="text-danger">{errorMsg}</h5>}

        {!loading && !errorMsg && list.length === 0 && <h5>No results</h5>}

        <div className="row">
          {list.map((item) => (
            <MovieItem key={item.imdbID} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
