import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home/Home';
import Musicas from './pages/Musicas/Musicas';  
import Contato from './pages/Contato/Contato';
import NotFound from './pages/NotFound/NotFound';

function App() {
  return (
    <div>
      <nav style={{
        background: '#121212',
        padding: '15px',
        textAlign: 'center'
      }}>
        <Link to="/" style={{margin: '10px', color: 'white', textDecoration: 'none', fontSize: '18px'}}>
          Home
        </Link>
        <Link to="/musicas" style={{margin: '10px', color: 'white', textDecoration: 'none', fontSize: '18px'}}>
          Músicas
        </Link>
        <Link to="/contato" style={{margin: '10px', color: 'white', textDecoration: 'none', fontSize: '18px'}}>
          Contato
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/musicas" element={<Musicas />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;

  