const API_URL = "http://localhost:8000"; // backend URL

// JUST FOR TEST I ADD ONLY 3 FRONT END links handlers
// LATER I CAN ADD MORE

// Get content info
export async function fetchContent(cid) {
  const res = await fetch(`${API_URL}/c?cid=${cid}`);
  if (!res.ok) throw new Error("Failed to fetch content");
  return res.json();
}


// Get last page info
export async function fetchLastPage(cid, lin) {
  const res = await fetch(`${API_URL}/lpi?cid=${cid}&lin=${lin}`);
  if (!res.ok) throw new Error("Failed to fetch last page info");
  return res.json();
}


// Get bookmarks
export async function fetchBookmarks(cid, lin) {
  const res = await fetch(`${API_URL}/gb?cid=${cid}&lin=${lin}`);
  if (!res.ok) throw new Error("Failed to fetch bookmarks");
  return res.json();
}

