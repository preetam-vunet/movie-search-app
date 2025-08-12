import React from 'react';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { MovieSummary } from '../models';

interface MovieCardProps {
  movie: MovieSummary;
  isFavorite: boolean;
  toggleFavorite: (imdbID: string) => void;
  onClick: (imdbID: string) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, isFavorite, toggleFavorite, onClick }) => {
  return (
    <Card sx={{ cursor: 'pointer', position: 'relative' }} onClick={() => onClick(movie.imdbID)}>
      <CardMedia
        component="img"
        height="320"
        image={
          movie?.Poster && movie.Poster.trim().toUpperCase() !== 'N/A'
            ? movie.Poster
            : 'https://placehold.co/300x450/cccccc/333333/png?text=No+Image'
        }
        alt={movie?.Title || 'Movie Poster'}
        onError={(e) => {
          e.currentTarget.src = 'https://placehold.co/300x450/cccccc/333333/png?text=No+Image';
        }}
      />
      <IconButton
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(movie.imdbID);
        }}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        sx={{ position: 'absolute', top: 8, right: 8, bgcolor: 'rgba(0,0,0,0.5)', color: 'white', '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' } }}
      >
        {isFavorite ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
      </IconButton>
      <CardContent>
        <Typography variant="subtitle1" noWrap title={movie.Title}>{movie.Title}</Typography>
        <Typography variant="body2" color="text.secondary">{movie.Year}</Typography>
      </CardContent>
    </Card>
  );
};

export default MovieCard;
