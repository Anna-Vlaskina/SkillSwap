import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavoriteOptimistic, selectIsSkillLiked } from '../model/slice';
import { FavoritesStorage } from '../lib/storage';

interface UseLikeReturn {
  isLiked: boolean;
  toggleLike: () => void;
  isLoading: boolean;
  likesCount: number;
}

export const useLike = (skillId: number): UseLikeReturn => {
  const dispatch = useDispatch();
  const [likesCount, setLikesCount] = useState(0);

  const isLiked = useSelector((state: any) => selectIsSkillLiked(skillId)(state));

  const isLoading = useSelector((state: any) => state.favorites?.status === 'loading');

  useEffect(() => {
    const count = FavoritesStorage.getLikesCount(skillId);
    setLikesCount(count);
  }, [skillId, isLiked]);

  useEffect(() => {
    const count = FavoritesStorage.getLikesCount(skillId);
    setLikesCount(count);
  }, [skillId, isLiked]);

  const toggleLike = useCallback(() => {
    if (!isLoading) {
      dispatch(toggleFavoriteOptimistic(skillId));
    }
  }, [dispatch, skillId, isLoading]);

  return {
    isLiked,
    toggleLike,
    isLoading,
    likesCount,
  };
};
