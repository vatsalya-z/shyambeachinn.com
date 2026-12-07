"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { BookingBottomSheet } from "@/components/booking/BookingBottomSheet";

export interface BookingPrefill {
  roomName?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

interface BookingContextValue {
  isOpen: boolean;
  prefill: BookingPrefill;
  openBookingSheet: (prefill?: BookingPrefill) => void;
  closeBookingSheet: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({});
  const [openKey, setOpenKey] = useState(0);

  const openBookingSheet = useCallback((nextPrefill?: BookingPrefill) => {
    setPrefill(nextPrefill || {});
    setOpenKey((k) => k + 1);
    setIsOpen(true);
  }, []);

  const closeBookingSheet = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({ isOpen, prefill, openBookingSheet, closeBookingSheet }),
    [isOpen, prefill, openBookingSheet, closeBookingSheet]
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
      {isOpen ? (
        <BookingBottomSheet
          key={openKey}
          isOpen={isOpen}
          prefill={prefill}
          onClose={closeBookingSheet}
        />
      ) : null}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
