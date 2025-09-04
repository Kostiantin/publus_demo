import React, { useState } from "react";
import { fetchLastPage } from "../api.js";

function LastPage() {
  const [cid, setCid] = useState("");
  const [lin, setLin] = useState("");
  const [info, setInfo] = useState(null);

  const handleFetch = async () => {
    try {
      const data = await fetchLastPage(cid, lin);
      setInfo(data);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Last Page Info</h5>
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
      {info && (
        <div>
          <p><b>Last Page:</b> {info.page}</p>
          <p><b>Updated:</b> {info.updatedAt}</p>
        </div>
      )}
    </div>
  );
}

export default LastPage;
