import { useEffect, useState } from 'react';
import { Components } from './pages/Components';
import { Explore } from './pages/Explore';
import { Map } from './pages/Map';
import { SearchResults } from './pages/SearchResults';
import { Welcome } from './pages/Welcome';
import './pages/pages.css';

// The Components page (default) and four screens: #welcome, #explore, #search and #map.
export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  if (hash === '#welcome') return <Welcome />;
  if (hash === '#explore') return <Explore />;
  if (hash === '#search') return <SearchResults />;
  if (hash === '#map') return <Map />;
  return <Components />;
}
