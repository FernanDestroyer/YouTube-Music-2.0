import { useState, useContext } from 'react';
import { MusicContext } from '../context/MusicContext';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const { playTrack } = useContext(MusicContext);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.length > 2) {
      const res = await fetch(`/api/search?q=${value}&limit=6`);
      const data = await res.json();
      setResults(data.data || []);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>BÚSQUEDA</h1>
      <input value={query} placeholder="Buscar canción..." onChange={handleSearch} style={{ width: '100%', padding: '15px', borderRadius: '50px', border: '1px solid #333', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px', marginTop: '2rem' }}>
        {results.map(track => (
          <div key={track.id} className="song-card" onClick={() => playTrack(track)}>
            <img src={track.album?.cover_medium} />
            <h4>{track.title}</h4>
            <p>{track.artist?.name || "Sin artista"}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Search;