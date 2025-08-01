// api/geocode.js

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { query, limit = 5 } = req.query;

  if (!query) {
    return res.status(400).json({ error: 'Missing query parameter' });
  }

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=${limit}&addressdetails=1`,
      {
        headers: {
          'User-Agent': 'JurniTravelApp/1.0 (travel@jurni.app)' // REQUIRED by Nominatim
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Nominatim API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Add metadata to response
    const result = {
      data,
      metadata: {
        query,
        limit,
        timestamp: new Date().toISOString(),
        source: 'nominatim-proxy'
      }
    };

    res.status(200).json(result);
  } catch (err) {
    console.error('Nominatim proxy error:', err);
    res.status(500).json({ 
      error: err.message,
      timestamp: new Date().toISOString()
    });
  }
} 