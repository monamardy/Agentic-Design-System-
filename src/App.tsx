import { useEffect, useState } from 'react';
import { Components } from './pages/Components';
import { Explore } from './pages/Explore';
import './pages/pages.css';

// Two pages: the Components page (default) and Explore (#explore, Topic 8).
export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return hash === '#explore' ? <Explore /> : <Components />;
}
