import { Link } from "react-router-dom";

export default function MovieItem({ item }) {
  const poster =
    item.Poster && item.Poster !== "N/A"
      ? item.Poster
      : "https://via.placeholder.com/300x450?text=No+Poster";

  return (
    <article className="col-12 col-sm-6 col-md-4 col-lg-3 p-3">
      <div className="p-2 border shadow-sm h-100 d-flex flex-column">
        <img
          src={poster}
          alt={item.Title}
          style={{
            width: "100%",
            height: 260,
            objectFit: "cover",
          }}
        />

        <h5 className="fw-bold mt-2" style={{ minHeight: 48 }}>
          {item.Title}
        </h5>

        <div>Year: {item.Year}</div>

        <div className="mt-auto">
          <Link className="moreInfoBtn" to={"/info/" + item.imdbID}>
            More Info
          </Link>
        </div>
      </div>
    </article>
  );
}
