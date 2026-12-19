import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CollectionsSection } from '../components/CollectionsSection';

export function AdornPage({ allProducts, loading, onAddToBag, onOpenRentalModal }) {
  const { category } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef(null);

  const activeCategory = category || 'all';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags?.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [allProducts, activeCategory, searchTerm]);

  const handleSelectCategory = (catId) => {
    navigate(catId === 'all' ? '/adorn' : `/adorn/${catId}`);
  };

  return (
    <CollectionsSection
      products={filteredProducts}
      loading={loading}
      activeCategory={activeCategory}
      onSelectCategory={handleSelectCategory}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      searchInputRef={searchInputRef}
      onAddToBag={onAddToBag}
      onOpenRentalModal={onOpenRentalModal}
    />
  );
}
