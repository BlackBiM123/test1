'use client';

import {
  createContext,
  useReducer,
  useEffect,
  useRef,
  type ReactNode,
  type Dispatch,
} from 'react';
import { getSocket } from '@/lib/socket';
import type { DropItem } from '@/types/drop';

const MAX_ITEMS = 20;

interface LiveDropState {
  items: DropItem[];
  isConnected: boolean;
  isPaused: boolean;
}

type LiveDropAction =
  | { type: 'SET_INITIAL'; payload: DropItem[] }
  | { type: 'ADD_DROPS'; payload: DropItem[] }
  | { type: 'CLEAR_DROPS' }
  | { type: 'SET_CONNECTED'; payload: boolean }
  | { type: 'SET_PAUSED'; payload: boolean };

export interface LiveDropContextValue {
  items: DropItem[];
  isConnected: boolean;
  isPaused: boolean;
  dispatch: Dispatch<LiveDropAction>;
}

export const LiveDropContext = createContext<LiveDropContextValue | null>(null);

function liveDropReducer(state: LiveDropState, action: LiveDropAction): LiveDropState {
  switch (action.type) {
    case 'SET_INITIAL':
      return {
        ...state,
        items: action.payload.map((item) => ({ ...item, isNew: false })),
      };
    case 'ADD_DROPS':
      return {
        ...state,
        items: [
          ...action.payload.map((item, i) => ({
            ...item,
            isNew: true,
            staggerIndex: action.payload.length - 1 - i,
          })),
          ...state.items,
        ].slice(0, MAX_ITEMS),
      };
    case 'CLEAR_DROPS':
      return { ...state, items: [] };
    case 'SET_CONNECTED':
      return { ...state, isConnected: action.payload };
    case 'SET_PAUSED':
      return { ...state, isPaused: action.payload };
    default:
      return state;
  }
}

export function LiveDropProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(liveDropReducer, {
    items: [],
    isConnected: false,
    isPaused: false,
  });

  const queueRef = useRef<DropItem[]>([]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const processQueue = () => {
      const queueSize = queueRef.current.length;

      if (queueSize > 0 && !state.isPaused) {
        // В ОНЛАЙНЕ - пачки до 4, в ОФЛАЙНЕ - строго по 1
        const batchSize = state.isConnected ? Math.min(queueSize, 4) : 1;
        const itemsToDrop = queueRef.current.splice(0, batchSize);

        if (itemsToDrop.length > 0) {
          dispatch({ type: 'ADD_DROPS', payload: itemsToDrop });
        }
      }

      timeoutId = setTimeout(processQueue, 800);
    };

    processQueue();

    return () => clearTimeout(timeoutId);
  }, [state.isConnected, state.isPaused]);

  useEffect(() => {
    if (!state.isPaused && queueRef.current.length > 3) {
      queueRef.current = queueRef.current.slice(-3);
    }
  }, [state.isPaused]);

  useEffect(() => {
    const socket = getSocket();

    const handleInitialDrops = (items: DropItem[]) => {
      dispatch({ type: 'SET_INITIAL', payload: items });
    };

    const handleNewDrops = (items: DropItem[]) => {
      queueRef.current.push(...items);
      if (queueRef.current.length > 20) {
        queueRef.current = queueRef.current.slice(-20);
      }
    };

    const handleConnect = () => {
      dispatch({ type: 'SET_CONNECTED', payload: true });
    };

    const handleDisconnect = () => {
      dispatch({ type: 'SET_CONNECTED', payload: false });
    };

    const handleConnectError = (error: Error) => {
      dispatch({ type: 'SET_CONNECTED', payload: false });
    };

    const handleWindowOnline = () => {
      if (!socket.connected) {
        socket.connect();
      } else {
        dispatch({ type: 'SET_CONNECTED', payload: true });
      }
    };

    const handleWindowOffline = () => {
      dispatch({ type: 'SET_CONNECTED', payload: false });
    };

    window.addEventListener('online', handleWindowOnline);
    window.addEventListener('offline', handleWindowOffline);

    socket.on('connect', handleConnect);
    socket.on('reconnect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.on('initial-drops', handleInitialDrops);
    socket.on('new-drops', handleNewDrops);

    socket.connect();

    return () => {
      window.removeEventListener('online', handleWindowOnline);
      window.removeEventListener('offline', handleWindowOffline);
      socket.off('connect', handleConnect);
      socket.off('reconnect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);
      socket.off('initial-drops', handleInitialDrops);
      socket.off('new-drops', handleNewDrops);
      socket.disconnect();
    };
  }, []);

  return (
    <LiveDropContext.Provider value={{
      items: state.items,
      isConnected: state.isConnected,
      isPaused: state.isPaused,
      dispatch
    }}>
      {children}
    </LiveDropContext.Provider>
  );
}
