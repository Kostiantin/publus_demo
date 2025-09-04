import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import ContentViewer from "./components/ContentViewer.js";
import LastPage from "./components/LastPage.js";
import Bookmarks from "./components/Bookmarks.js";

function App() {
  return (
    <div className="container my-4">
      <h2 className="mb-4">Publus Client Demo</h2>
      <ContentViewer />
      <Bookmarks />
      <LastPage />
    </div>
  );
}

export default App;
