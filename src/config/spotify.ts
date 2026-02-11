/**
 * Spotify embed config.
 * Yacht Rock playlist - Cruise to the smooth grooves of these yacht rock tunes.
 */

function getSpotifyEmbedUrl(): string | null {
  // Default to Yacht Rock playlist
  const url =
    process.env.NEXT_PUBLIC_SPOTIFY_PLAYLIST_URL ||
    "https://open.spotify.com/playlist/37i9dQZF1DXb3m918yXHxA";
  
  if (!url.trim()) return null;
  // If it's already an embed URL, use it
  if (url.includes("open.spotify.com/embed")) return url;
  // Convert share URL to embed URL
  // e.g. https://open.spotify.com/playlist/xxx -> https://open.spotify.com/embed/playlist/xxx
  const match = url.match(/open\.spotify\.com\/(playlist|album|track)\/([a-zA-Z0-9]+)/);
  if (!match) return null;
  const [, type, id] = match;
  return `https://open.spotify.com/embed/${type}/${id}`;
}

export const SPOTIFY_EMBED_URL = getSpotifyEmbedUrl();
