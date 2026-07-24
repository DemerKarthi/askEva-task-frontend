import { useState, useCallback, useEffect } from 'react';
import { fetchActivities } from '../../../services/activity.service';
import { toast } from 'sonner';

export const useActivities = (limit = 5) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadActivities = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      setError(null);
      const data = await fetchActivities({ limit });
      
      const mapped = data.map(act => ({
        id: act._id,
        type: act.type,
        title: act.title,
        message: act.description,
        time: 'Just now', // Replace with date-fns formatDistanceToNow in component if needed, or simple string
        createdAt: act.createdAt
      }));
      
      setActivities(mapped);
    } catch (err) {
      console.error('Failed to load activities:', err);
      setError('Unable to load timeline.');
      toast.error('Failed to update timeline');
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    loadActivities();
  }, [loadActivities]);

  return { activities, loading, error, refetch: loadActivities };
};
