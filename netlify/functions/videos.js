const CORS = {
  "Access-Control-Allow-Origin": "https://aljnwbdr92-crypto.github.io",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Content-Type": "application/json"
};

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: CORS, body: "" };
  }

  try {
    let accessToken = "";
    let cursor = 0;
    const auth = event.headers.authorization || event.headers.Authorization || "";
    if (auth.startsWith("Bearer ")) accessToken = auth.slice(7);
    if (event.body) {
      const parsed = JSON.parse(event.body);
      if (!accessToken) accessToken = parsed.access_token || "";
      if (parsed.cursor) cursor = parsed.cursor;
    }
    if (!accessToken) {
      return { statusCode: 400, headers: CORS, body: JSON.stringify({ error: "missing_access_token" }) };
    }

    const fields = "id,title,video_description,duration,cover_image_url,share_url,view_count,like_count,comment_count,share_count,create_time";
    const res = await fetch("https://open.tiktokapis.com/v2/video/list/?fields=" + fields, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + accessToken,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ max_count: 20, cursor: cursor })
    });

    const data = await res.json();
    return { statusCode: res.status, headers: CORS, body: JSON.stringify(data) };
  } catch (err) {
    return { statusCode: 500, headers: CORS, body: JSON.stringify({ error: "server_error" }) };
  }
};
