export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', 'https://aljnwbdr92-crypto.github.io');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  const fields = 'id,title,video_description,cover_image_url,share_url,view_count,like_count,comment_count,share_count,create_time,duration';
  const r = await fetch('https://open.tiktokapis.com/v2/video/list/?fields=' + fields, {
    method: 'POST',
    headers: {
      Authorization: req.headers.authorization || '',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ max_count: 20 })
  });
  return res.status(r.status).json(await r.json());
}
