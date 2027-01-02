import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

function isOfflineFromNetInfo(state: {
  isConnected: boolean | null;
  isInternetReachable: boolean | null;
}): boolean {
  if (state.isConnected === false) {
    return true;
  }

  return state.isInternetReachable === false;
}

export function useIsOffline(): boolean {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsOffline(isOfflineFromNetInfo(state));
    });

    void NetInfo.fetch().then((state) => {
      setIsOffline(isOfflineFromNetInfo(state));
    });

    return unsubscribe;
  }, []);

  return isOffline;
}
