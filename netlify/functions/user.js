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
    const auth = event.headers.authorization || event.headers.Authorization || "";
    if (auth.startsWith("Bearer ")) accessToken = auth.slice(7);
    if (!accessToken && event.body) {
      accessToken = JSON.parse(event.body).access_token || "";
    }
    if (!accessToken) {
      return { statusCode: 400, headers: CORS, body: JSON.stringify({ error: "missing_access_token" }) };
    }

    const fields = "open_id,union_id,avatar_url,display_name,bio_description,profile_deep_link,is_verified,username,follower_count,following_count,likes_count,video_count";
    const res = await fetch("https://open.tiktokapis.com/v2/user/info/?fields=" + fields, {
      headers: { "Authorization": "Bearer " + accessToken }
    });

    const data = await res.json();
    return { statusCode: res.status, headers: CORS, body: JSON.stringify(data) };
  } catch (err) {
    return { statusCode: 500, headers: CORS, body: JSON.stringify({ error: "server_error" }) };
  }
};
