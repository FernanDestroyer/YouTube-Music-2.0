import { useContext } from 'react';
import { MusicContext } from '../context/MusicContext';

const Home = () => {
  const { history, playTrack, clearHistory } = useContext(MusicContext);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>INICIO</h1>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>Escuchado recientemente</h3>
        {history.length > 0 && (
          <button onClick={clearHistory} style={{ background: '#ff0055', border: 'none', color: 'white', padding: '10px 20px', borderRadius: '20px', cursor: 'pointer' }}>
            ELIMINAR HISTORIAL
          </button>
        )}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '20px', marginTop: '20px' }}>
        {history.map(track => (
          <div key={track.id} className="song-card" onClick={() => playTrack(track)}>
            <img src={track.album?.cover_medium} />
            <p>{track.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Home;