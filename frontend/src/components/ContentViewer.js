import React, { useState } from "react";
import { fetchContent } from "../api.js";

function ContentViewer() {
  const [cid, setCid] = useState("");
  const [content, setContent] = useState(null);

  const handleFetch = async () => {
    try {
      const data = await fetchContent(cid);
      setContent(data);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Content Info</h5>
      <div className="input-group mb-2">
        <input
          type="text"
          className="form-control"
          placeholder="Enter CID"
          value={cid}
          onChange={(e) => setCid(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleFetch}>
          Fetch
        </button>
      </div>
      {content && (
        <div>
          <p><b>Title:</b> {content.title}</p>
          <p><b>Author:</b> {content.author || "N/A"}</p>
          <p><b>Pages:</b> {content.pages}</p>
        </div>
      )}
    </div>
  );
}

export default ContentViewer;
