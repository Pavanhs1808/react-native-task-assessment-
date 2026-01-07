import { useCallback, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Generic hook to persist a simple value (stringifiable) under a key
export function useAsyncStorage<T = string>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const loadedRef = useRef(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(key);
        if (mounted && raw != null) {
          setValue(JSON.parse(raw));
        }
      } catch (e) {
        // ignore
      } finally {
        loadedRef.current = true;
      }
    })();
    return () => {
      mounted = false;
    };
  }, [key]);

  const persist = useCallback(
    async (next: T) => {
      setValue(next);
      try {
        await AsyncStorage.setItem(key, JSON.stringify(next));
      } catch (e) {
        // ignore persistence errors
      }
    },
    [key]
  );

  return { value, setValue: persist, loaded: loadedRef.current } as const;
}
