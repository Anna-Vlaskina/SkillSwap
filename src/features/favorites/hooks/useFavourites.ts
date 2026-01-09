import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  initializeFavorites,
  toggleFavoriteOptimistic,
  selectLikedSkillIds,
  selectFavoritesCount,
  selectIsSkillLiked as selectIsSkillLikedSelector,
  selectFavoritesStatus,
  selectFavoritesError,
} from '../model/slice';

export const useFavorites = () => {
  const dispatch = useDispatch();

  const likedSkillIds = useSelector(selectLikedSkillIds);
  const favoritesCount = useSelector(selectFavoritesCount);
  const status = useSelector(selectFavoritesStatus);
  const error = useSelector(selectFavoritesError);

  const initialize = useCallback(() => {
    dispatch(initializeFavorites());
  }, [dispatch]);

  const toggleFavorite = useCallback(
    (skillId: number) => {
      dispatch(toggleFavoriteOptimistic(skillId));
    },
    [dispatch]
  );

  const isSkillLiked = useCallback((skillId: number) => {
    return (state: any) => selectIsSkillLikedSelector(skillId)(state);
  }, []);

  const checkIsLiked = useCallback(
    (skillId: number) => {
      return likedSkillIds.includes(skillId);
    },
    [likedSkillIds]
  );

  return {
    likedSkillIds,
    favoritesCount,
    status,
    error,
    initialize,
    toggleFavorite,
    isSkillLiked,
    checkIsLiked,
  };
};
