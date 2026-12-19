import { useEffect } from 'react';
import { AttireComingSoon } from '../components/AttireComingSoon';

export function AttirePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return <AttireComingSoon />;
}
