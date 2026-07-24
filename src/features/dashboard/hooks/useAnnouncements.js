import { useState, useCallback, useEffect } from 'react';
import { fetchAnnouncements } from '../../../services/announcement.service';
import { toast } from 'sonner';

export const useAnnouncements = (limit = 5) => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadAnnouncements = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      setError(null);
      
      const data = await fetchAnnouncements({ active: true, limit });
      
      const mapped = data.map(ann => ({
        id: ann._id,
        title: ann.title,
        description: ann.description,
        priority: ann.priority,
        active: ann.active,
        createdAt: ann.createdAt
      }));
      
      setAnnouncements(mapped);
    } catch (err) {
      console.error('Failed to load announcements:', err);
      setError('Unable to load announcements.');
      toast.error('Failed to update announcements');
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    loadAnnouncements();
  }, [loadAnnouncements]);

  return { announcements, loading, error, refetch: loadAnnouncements };
};
