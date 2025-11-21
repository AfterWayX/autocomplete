'use client';

import AutoComplete from '@/components/AutoComplete';
import type { SearchItem } from '@/types';
import { useState } from 'react';

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<SearchItem | null>(null);
  const handleSelect = (item: SearchItem) => {
    setSelectedItem(item);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{ width: '100%', maxWidth: '600px' }}>
        <h1 style={{ 
          fontSize: '28px', 
          marginBottom: '12px',
          textAlign: 'center',
          fontWeight: '600'
        }}>
          Auto-Complete Component
        </h1>
        <p style={{ 
          fontSize: '16px', 
          marginBottom: '32px',
          textAlign: 'center',
          color: '#666'
        }}>
          Start typing to search. Uses real API calls to Playwright demo API.
          Use arrow keys to navigate, Enter to select, and Escape to close.
        </p>
        {selectedItem && (
          <div style={{ marginTop: '20px', marginBottom: '20px', textAlign: 'center' }}>
            <p style={{ fontSize: '16px', marginBottom: '8px' }}>Selected Item:</p>
            <p style={{ fontSize: '18px', fontWeight: '500' }}>{selectedItem.name}</p>
            <p style={{ fontSize: '14px', color: '#666' }}>{selectedItem.category}</p>
          </div>
        )}
        <AutoComplete 
          placeholder="Type to search..."
          onSelect={handleSelect}
        />
      </div>
    </div>
  );
}
