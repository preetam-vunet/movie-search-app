import React from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';

interface SearchInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  loading: boolean;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange, loading }) => {
  return (
    <TextField
      fullWidth
      variant="outlined"
      label="Search for movies (min 2 chars)"
      value={value}
      onChange={onChange}
      disabled={loading}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}
      sx={{ marginBottom: 2 }}
    />
  );
};

export default SearchInput;
