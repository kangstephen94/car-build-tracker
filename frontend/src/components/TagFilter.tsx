import { useState, useEffect } from 'react';
import { getFilterMakes, getFilterModels, getFilterYears } from '@/api/archive';

interface TagFilterProps {
  onFilterChange: (make?: string, model?: string, year?: number) => void;
}

export function TagFilter({ onFilterChange }: TagFilterProps) {
  const [makes, setMakes] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [years, setYears] = useState<number[]>([]);
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedYear, setSelectedYear] = useState('');

  useEffect(() => {
    getFilterMakes().then(setMakes).catch(() => {});
  }, []);

  useEffect(() => {
    if (selectedMake) {
      getFilterModels(selectedMake).then(setModels).catch(() => {});
    } else {
      setModels([]);
    }
    setSelectedModel('');
    setSelectedYear('');
    setYears([]);
  }, [selectedMake]);

  useEffect(() => {
    if (selectedMake && selectedModel) {
      getFilterYears(selectedMake, selectedModel).then(setYears).catch(() => {});
    } else {
      setYears([]);
    }
    setSelectedYear('');
  }, [selectedMake, selectedModel]);

  useEffect(() => {
    onFilterChange(
      selectedMake || undefined,
      selectedModel || undefined,
      selectedYear ? Number(selectedYear) : undefined
    );
  }, [selectedMake, selectedModel, selectedYear]);

  const hasFilters = selectedMake || selectedModel || selectedYear;

  const clearFilters = () => {
    setSelectedMake('');
    setSelectedModel('');
    setSelectedYear('');
  };

  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
      <select
        value={selectedMake}
        onChange={(e) => setSelectedMake(e.target.value)}
        style={{ padding: '0.4rem 0.6rem', borderRadius: '4px', border: '1px solid #ccc' }}
      >
        <option value="">All Makes</option>
        {makes.map((make) => (
          <option key={make} value={make}>{make}</option>
        ))}
      </select>

      <select
        value={selectedModel}
        onChange={(e) => setSelectedModel(e.target.value)}
        disabled={!selectedMake}
        style={{ padding: '0.4rem 0.6rem', borderRadius: '4px', border: '1px solid #ccc' }}
      >
        <option value="">All Models</option>
        {models.map((model) => (
          <option key={model} value={model}>{model}</option>
        ))}
      </select>

      <select
        value={selectedYear}
        onChange={(e) => setSelectedYear(e.target.value)}
        disabled={!selectedModel}
        style={{ padding: '0.4rem 0.6rem', borderRadius: '4px', border: '1px solid #ccc' }}
      >
        <option value="">All Years</option>
        {years.map((year) => (
          <option key={year} value={year}>{year}</option>
        ))}
      </select>

      {hasFilters && (
        <button
          className="secondary"
          onClick={clearFilters}
          style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
