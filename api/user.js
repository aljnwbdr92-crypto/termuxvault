export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', 'https://aljnwbdr92-crypto.github.io');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  const fields = 'open_id,union_id,avatar_url,display_name,bio_description,profile_deep_link,is_verified,follower_count,following_count,likes_count,video_count';
  const r = await fetch('https://open.tiktokapis.com/v2/user/info/?fields=' + fields, {
    headers: { Authorization: req.headers.authorization || '' }
  });
  return res.status(r.status).json(await r.json());
}
