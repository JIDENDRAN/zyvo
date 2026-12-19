import { useEffect } from 'react';
import { AboutAndContact } from '../components/AboutAndContact';

export function ContactPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return <AboutAndContact />;
}
