// src/utils/useStorage.js
import { useState, useEffect, useRef } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Works like useState, but the value is saved to AsyncStorage and
// restored the next time the app opens.
// Returns [value, setValue, loaded].
export default function useStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [loaded, setLoaded] = useState(false);

  // Only allow saving after the saved data was read successfully.
  // If reading fails, we must NOT overwrite the saved data with defaults.
  const canSave = useRef(false);

  // 1. Load once when the app starts
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const saved = await AsyncStorage.getItem(key);
        if (cancelled) return;

        if (saved !== null) {
          try {
            setValue(JSON.parse(saved));
          } catch {
            console.warn(`Saved "${key}" is corrupted, using defaults.`);
          }
        }
        canSave.current = true; // read worked (even if nothing was saved yet)
      } catch (error) {
        console.warn(`Could not load "${key}":`, error);
        // canSave stays false so the old data is not overwritten
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [key]);

  // 2. Save every time the value changes
  useEffect(() => {
    if (!loaded || !canSave.current) return;

    AsyncStorage.setItem(key, JSON.stringify(value)).catch((error) =>
      console.warn(`Could not save "${key}":`, error)
    );
  }, [key, value, loaded]);

  return [value, setValue, loaded];
}