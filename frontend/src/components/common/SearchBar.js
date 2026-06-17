import React, { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';

const SearchBar = ({ onSearch, placeholder = 'Search...' }) => {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    setValue(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', background: '#f5f5f5', borderRadius: 10, padding: '8px 14px', gap: 8, maxWidth: 340 }}>
      <SearchIcon style={{ color: '#888', fontSize: 20 }} />
      <input
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 14, width: '100%' }}
      />
    </div>
  );
};

export default SearchBar;