import { useState } from 'react';
import { getHealthProfile } from '../api';

export function useHealthProfile(token: string, petId: string) {
  const [loading, setLoading] = useState(false);

  const loadHealthProfile = async () => {
    setLoading(true);
    try {
      return await getHealthProfile(token, petId);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    loadHealthProfile,
  };
}
