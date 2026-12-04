import { useEffect, useState } from 'react';
import { Components } from './pages/Components';
import { Explore } from './pages/Explore';
import { SearchResults } from './pages/SearchResults';
import { Welcome } from './pages/Welcome';
import './pages/pages.css';

// The Components page (default) and three screens: #welcome, #explore and #search.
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
  return <Components />;
}
