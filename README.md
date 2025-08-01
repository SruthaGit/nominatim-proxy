# 🌍 Nominatim Proxy

A Vercel serverless function that acts as a proxy for the Nominatim geocoding API, avoiding CORS issues and providing better rate limiting.

## 🚀 Quick Start

### 1. Deploy to Vercel

1. **Fork this repo** or create a new GitHub repository
2. **Connect to Vercel** at [vercel.com](https://vercel.com)
3. **Import your repo** and deploy
4. **Get your URL** (e.g., `https://your-app.vercel.app`)

### 2. Use in Your App

```typescript
const searchLocation = async (query: string) => {
  const response = await fetch(
    `https://your-app.vercel.app/api/geocode?query=${encodeURIComponent(query)}&limit=5`
  );
  const result = await response.json();
  return result.data; // Array of location results
};
```

## 📡 API Endpoints

### GET `/api/geocode`

**Parameters:**
- `query` (required): Search term (e.g., "Paris", "Eiffel Tower")
- `limit` (optional): Number of results (default: 5, max: 10)

**Example:**
```
GET /api/geocode?query=Paris&limit=3
```

**Response:**
```json
{
  "data": [
    {
      "place_id": "298211436",
      "lat": "48.8566969",
      "lon": "2.3514616",
      "display_name": "Paris, Île-de-France, France",
      "osm_type": "relation",
      "class": "place",
      "type": "city"
    }
  ],
  "metadata": {
    "query": "Paris",
    "limit": 3,
    "timestamp": "2024-01-01T12:00:00.000Z",
    "source": "nominatim-proxy"
  }
}
```

## 🔧 Features

- ✅ **CORS Enabled** - Works from any domain
- ✅ **Rate Limiting** - Respects Nominatim's 1 request/second limit
- ✅ **Error Handling** - Proper error responses
- ✅ **Metadata** - Query info and timestamps
- ✅ **Serverless** - Scales automatically

## 🛠️ Development

### Local Development
```bash
npm install
npm run dev
```

### Deploy
```bash
npm run deploy
```

## 📝 License

MIT License - Feel free to use for your projects!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Built for Jurni Travel App** 🌍✈️ 