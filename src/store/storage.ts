import { Platform } from "react-native";
import { Storage } from "redux-persist";

// In-memory storage fallback
const createMemoryStorage = () => {
  const memoryStorage: Record<string, string> = {};
  return {
    set: (key: string, value: string) => {
      memoryStorage[key] = value;
    },
    getString: (key: string) => {
      return memoryStorage[key];
    },
    delete: (key: string) => {
      delete memoryStorage[key];
    },
  };
};

// Platform-specific storage implementation
const getStorage = (): {
  set: (key: string, value: string) => void;
  getString: (key: string) => string | undefined;
  delete: (key: string) => void;
} => {
  // Check if we're in a browser environment with localStorage available
  const isWebBrowser =
    Platform.OS === "web" &&
    typeof window !== "undefined" &&
    typeof localStorage !== "undefined";

  if (isWebBrowser) {
    // Use localStorage for web browser
    return {
      set: (key: string, value: string) => {
        try {
          localStorage.setItem(key, value);
        } catch (error) {
          console.warn("localStorage.setItem failed:", error);
        }
      },
      getString: (key: string) => {
        try {
          return localStorage.getItem(key) ?? undefined;
        } catch (error) {
          console.warn("localStorage.getItem failed:", error);
          return undefined;
        }
      },
      delete: (key: string) => {
        try {
          localStorage.removeItem(key);
        } catch (error) {
          console.warn("localStorage.removeItem failed:", error);
        }
      },
    };
  }

  // For native platforms (iOS/Android), use MMKV
  if (Platform.OS !== "web") {
    try {
      // Use dynamic import pattern compatible with Node 25 and modern bundlers
      const MMKV = require("react-native-mmkv").default;
      if (MMKV && typeof MMKV === "function") {
        return new MMKV();
      }
    } catch (error) {
      // MMKV not available or failed to load
      console.warn("MMKV not available, falling back to in-memory storage:", error);
    }
  }

  // Fallback to in-memory storage for SSR, Node.js, or when other storage fails
  return createMemoryStorage();
};

const storage = getStorage();

export const reduxStorage: Storage = {
  setItem: (key: string, value: string) => {
    storage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key: string) => {
    const value = storage.getString(key);
    return Promise.resolve(value ?? null);
  },
  removeItem: (key: string) => {
    storage.delete(key);
    return Promise.resolve();
  },
};
