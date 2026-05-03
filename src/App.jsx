// src/App.jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { MusicProvider } from './context/MusicContext';
import Home from './pages/Home';
import Search from './pages/Search';
import Player from './components/Player';

function App() {
  return (
    <MusicProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          
          {/* Navegación Neopunk */}
          <nav style={styles.nav}>
            <div style={styles.logo}>YouTube Music 2.0</div>
            <div style={styles.links}>
              <Link to="/" style={styles.navLink}>[ INICIO ]</Link>
              <Link to="/search" style={styles.navLink}>[ BUSCAR ]</Link>
            </div>
          </nav>

          {/* Contenido principal */}
          <main style={{ flex: 1, padding: '120px 20px 150px 20px' }}> {/* Padded para nav y player */}
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
            </Routes>
          </main>

          <Player />
        </div>
      </BrowserRouter>
    </MusicProvider>
  );
}

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 40px',
    background: 'rgba(5, 5, 9, 0.8)',
    backdropFilter: blur('10px'),
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    zIndex: 1000,
    boxSizing: 'border-box',
  },
  logo: {
    fontFamily: 'Syncopate, sans-serif',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    background: 'linear-gradient(to right, #00ffff, #ff00ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '3px',
  },
  links: {
    display: 'flex',
    gap: '30px',
  },
  navLink: {
    fontFamily: 'Syncopate, sans-serif',
    color: 'white',
    textDecoration: 'none',
    fontSize: '0.8rem',
    transition: '0.3s',
    letterSpacing: '1px',
  },
};

export default App;