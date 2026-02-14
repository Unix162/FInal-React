import React, { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function SearchMovie() {
  const inputRef = useRef();
  const nav = useNavigate();
  const [query] = useSearchParams();

  useEffect(() => {
    const s = query.get("s") || "";
    if (inputRef.current) inputRef.current.value = s;
  }, [query]);

  const onSub = (e) => {
    e.preventDefault();
    const val = inputRef.current.value.trim();

    if (!val) {
      nav("/?s=black");
      return;
    }

    nav("/?s=" + encodeURIComponent(val));
  };

  return (
    <div className="my-2 d-flex justify-content-center">
      <form onSubmit={onSub} className="col-12 col-sm-8 col-md-6 col-lg-4 d-flex gap-2">
        <input
          ref={inputRef}
          placeholder="Search Movies"
          type="search"
          className="form-control"
        />
        <button className="moreInfoBtn" type="submit">
          Search
        </button>
      </form>
    </div>
  );
}
