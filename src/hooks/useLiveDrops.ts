import { useContext } from 'react';
import { LiveDropContext, type LiveDropContextValue } from '@/context/LiveDropContext';

export function useLiveDrops(): LiveDropContextValue {
  const context = useContext(LiveDropContext);

  if (!context) {
    throw new Error('useLiveDrops must be used within a LiveDropProvider');
  }

  return context;
}
