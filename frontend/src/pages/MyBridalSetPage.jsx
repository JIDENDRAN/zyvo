import { useEffect } from 'react';
import { MyBridalSetBuilder } from '../components/MyBridalSetBuilder';

export function MyBridalSetPage({ allProducts }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return <MyBridalSetBuilder allProducts={allProducts} />;
}
