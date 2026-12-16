/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from 'react';
import { admobService } from '../services/AdMobService';

const STORAGE_KEY = 'adsBlockedUntil';
const MODAL_INTERVAL_MS = 5 * 60 * 1000;

interface AdsContextType {
  modalVisible: boolean;
  isAdFree: boolean;
  showModal: () => void;
  hideModal: () => void;
  blockAdsForDuration: (durationMs: number) => void;
}

const AdsContext = createContext<AdsContextType | null>(null);

export const useAdsContext = (): AdsContextType => {
  const ctx = useContext(AdsContext);
  if (!ctx) throw new Error('useAdsContext must be used within AdsProvider');
  return ctx;
};

export const AdsProvider = ({ children }: { children: ReactNode }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [isAdFree, setIsAdFree] = useState(false);
  const modalTimerRef = useRef<NodeJS.Timeout | null>(null);
  const blockTimerRef = useRef<NodeJS.Timeout | null>(null);

  const clearModalTimer = () => {
    if (modalTimerRef.current) {
      clearTimeout(modalTimerRef.current);
      modalTimerRef.current = null;
    }
  };

  const clearBlockTimer = () => {
    if (blockTimerRef.current) {
      clearTimeout(blockTimerRef.current);
      blockTimerRef.current = null;
    }
  };

  const startModalTimer = useCallback(() => {
    clearModalTimer();
    modalTimerRef.current = setTimeout(() => {
      if (!admobService.isBlocked()) {
        setModalVisible(true);
      }
    }, MODAL_INTERVAL_MS);
  }, []);

  const showModal = useCallback(() => {
    if (!admobService.isBlocked()) {
      setModalVisible(true);
    }
  }, []);

  const hideModal = useCallback(() => {
    setModalVisible(false);
    if (!admobService.isBlocked()) {
      startModalTimer();
    }
  }, [startModalTimer]);

  const blockAdsForDuration = useCallback((durationMs: number) => {
    const until = Date.now() + durationMs;
    admobService.setBlockedUntil(until);
    localStorage.setItem(STORAGE_KEY, String(until));
    setIsAdFree(true);
    setModalVisible(false);
    clearModalTimer();

    clearBlockTimer();
    blockTimerRef.current = setTimeout(() => {
      admobService.setBlockedUntil(null);
      localStorage.removeItem(STORAGE_KEY);
      setIsAdFree(false);
      admobService.showBanner().catch(console.error);
      startModalTimer();
    }, durationMs);
  }, [startModalTimer]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const until = Number(stored);
      if (until > Date.now()) {
        admobService.setBlockedUntil(until);
        setIsAdFree(true);
        const remaining = until - Date.now();
        blockTimerRef.current = setTimeout(() => {
          admobService.setBlockedUntil(null);
          localStorage.removeItem(STORAGE_KEY);
          setIsAdFree(false);
          admobService.showBanner().catch(console.error);
          startModalTimer();
        }, remaining);
        return;
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    admobService.showBanner().catch(console.error);
    startModalTimer();

    return () => {
      clearModalTimer();
      clearBlockTimer();
    };
  }, [startModalTimer]);

  return (
    <AdsContext.Provider value={{ modalVisible, isAdFree, showModal, hideModal, blockAdsForDuration }}>
      {children}
    </AdsContext.Provider>
  );
};
