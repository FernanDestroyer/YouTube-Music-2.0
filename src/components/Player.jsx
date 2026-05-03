// src/components/Player.jsx
import { useContext } from 'react';
import { MusicContext } from '../context/MusicContext';

const Player = () => {
  const { currentTrack, isPlaying, togglePlay } = useContext(MusicContext);

  // No renderizar nada si no hay canción seleccionada (opcional, para limpieza)
  if (!currentTrack) return null;

  return (
    <div style={styles.playerWrapper}>
      <div style={styles.playerContainer}>
        {/* Info de la canción */}
        <div style={styles.trackInfo}>
          <img 
            src={currentTrack.album?.cover_small} 
            alt="cover" 
            style={styles.coverArt} 
          />
          <div>
            <div style={styles.title}>{currentTrack.title}</div>
            <div style={styles.artist}>{currentTrack.artist?.name}</div>
          </div>
        </div>

        {/* Controles de Neón */}
        <button 
          onClick={togglePlay} 
          style={{
            ...styles.playButton,
            boxShadow: isPlaying ? '0 0 15px #ff00ff' : '0 0 15px #00ffff',
            borderColor: isPlaying ? '#ff00ff' : '#00ffff',
            color: isPlaying ? '#ff00ff' : '#00ffff',
          }}
        >
          {isPlaying ? (
            /* Icono Pausa (dos barras) */
            <span style={styles.icon}>||</span>
          ) : (
            /* Icono Play (triángulo) */
            <span style={styles.icon}>▶</span>
          )}
        </button>
      </div>
    </div>
  );
};

const styles = {
  playerWrapper: {
    position: 'fixed',
    bottom: '30px', /* Flotando */
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    zIndex: 1000,
    pointerEvents: 'none', /* Deja pasar clicks fuera del contenedor */
  },
  playerContainer: {
    width: '90%',
    maxWidth: '800px',
    background: 'rgba(255, 255, 255, 0.03)',
    backdropFilter: blur('15px'),
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '50px', /* Forma de píldora */
    padding: '10px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    pointerEvents: 'auto', /* Habilita clicks dentro */
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
  },
  trackInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    color: 'white',
    width: '70%',
  },
  coverArt: {
    width: '50px',
    height: '50px',
    borderRadius: '50%', /* Circular en el player */
    border: '2px solid rgba(255, 255, 255, 0.2)',
    objectFit: 'cover',
  },
  title: {
    fontWeight: '600',
    fontSize: '0.9rem',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  artist: {
    fontSize: '0.75rem',
    color: '#b3b3b3',
  },
  playButton: {
    background: 'transparent',
    border: '2px solid',
    borderRadius: '50%',
    width: '50px',
    height: '50px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    outline: 'none',
  },
  icon: {
    fontSize: '1.2rem',
    fontFamily: 'sans-serif', /* Para los símbolos */
  },
};

export default Player;