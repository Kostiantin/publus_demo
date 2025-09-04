import React, { useState } from "react";
import { fetchBookmarks } from "../api.js";

function Bookmarks() {
  const [cid, setCid] = useState("");
  const [lin, setLin] = useState("");
  const [bookmarks, setBookmarks] = useState([]);

  const handleFetch = async () => {
    try {
      const data = await fetchBookmarks(cid, lin);
      setBookmarks(data);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Bookmarks</h5>
      <div className="input-group mb-2">
        <input
          type="text"
          className="form-control"
          placeholder="CID"
          value={cid}
          onChange={(e) => setCid(e.target.value)}
        />
        <input
          type="text"
          className="form-control"
          placeholder="Login ID"
          value={lin}
          onChange={(e) => setLin(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleFetch}>
          Fetch
        </button>
      </div>
      {bookmarks.length > 0 && (
        <ul className="list-group">
          {bookmarks.map((b, i) => (
            <li className="list-group-item" key={i}>
              Page {b.page} – {b.note || "No note"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Bookmarks;
