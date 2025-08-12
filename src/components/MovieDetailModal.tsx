import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CloseIcon from '@mui/icons-material/Close';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { MovieDetail } from '../models';

interface MovieDetailModalProps {
  movie: MovieDetail;
  darkMode: boolean;
  favorites: Set<string>;
  toggleFavorite: (imdbID: string) => void;
  onClose: () => void;
}

const MovieDetailModal: React.FC<MovieDetailModalProps> = ({ movie, darkMode, favorites, toggleFavorite, onClose }) => {
  const isFav = favorites.has(movie.imdbID);

  return (
    <Dialog open={true} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ m: 0, p: 2 }}>
        {movie.Title} ({movie.Year})
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
            alt={movie.Title}
            style={{ maxWidth: '300px', width: '100%', borderRadius: 8 }}
          />
          <div>
            <Typography variant="body1" paragraph>{movie.Plot}</Typography>
            <Typography variant="body2"><b>Director:</b> {movie.Director}</Typography>
            <Typography variant="body2"><b>Genre:</b> {movie.Genre}</Typography>
            {movie.Runtime && <Typography variant="body2"><b>Runtime:</b> {movie.Runtime}</Typography>}
            {movie.Actors && <Typography variant="body2"><b>Actors:</b> {movie.Actors}</Typography>}
            {movie.imdbRating && <Typography variant="body2"><b>IMDb Rating:</b> ⭐ {movie.imdbRating}/10</Typography>}

            <Stack direction="row" spacing={1} sx={{ marginTop: 2, flexWrap: 'wrap' }}>
              {movie.Genre.split(', ').map((g) => (
                <Chip key={g} label={g} variant={darkMode ? 'outlined' : 'filled'} />
              ))}
            </Stack>
          </div>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button
          variant={isFav ? 'contained' : 'outlined'}
          color={isFav ? 'error' : 'primary'}
          startIcon={isFav ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          onClick={() => toggleFavorite(movie.imdbID)}
        >
          {isFav ? 'Remove from Favorites' : 'Add to Favorites'}
        </Button>
        <Button onClick={onClose} variant="text" color="secondary">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MovieDetailModal;
