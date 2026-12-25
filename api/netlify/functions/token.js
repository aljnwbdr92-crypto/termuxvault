exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': 'https://aljnwbdr92-crypto.github.io',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Content-Type': 'application/json'
  };
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers, body: '' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers, body: JSON.stringify({ error: 'method_not_allowed' }) };
  const { code, redirect_uri } = JSON.parse(event.body || '{}');
  if (!code || !redirect_uri) return { statusCode: 400, headers, body: JSON.stringify({ error: 'missing_code' }) };
  const body = new URLSearchParams({
    client_key: process.env.TIKTOK_CLIENT_KEY,
    client_secret: process.env.TIKTOK_CLIENT_SECRET,
    code,
    grant_type: 'authorization_code',
    redirect_uri
  });
  const r = await fetch('https://open.tiktokapis.com/v2/oauth/token/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body
  });
  const j = await r.json();
  return {
    statusCode: r.status,
    headers,
    body: JSON.stringify({
      access_token: j.access_token,
      expires_in: j.expires_in,
      open_id: j.open_id,
      scope: j.scope,
      error: j.error,
      error_description: j.error_description
    })
  };
};
