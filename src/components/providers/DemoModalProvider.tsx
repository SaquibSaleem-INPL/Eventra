"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { EdgeSwipeHandles } from "@/components/ui/EdgeSwipeHandles";
import { LeftFormPopup } from "@/components/ui/LeftFormPopup";
import { RightSoftwarePopup } from "@/components/ui/RightSoftwarePopup";
import { ContactModal } from "@/components/ui/ContactModal";

type ActiveDrawer = "closed" | "form" | "software" | "contact";

interface DemoModalContextValue {
  activeDrawer: ActiveDrawer;
  openFormPopup: () => void;
  openSoftwarePopup: () => void;
  openContactPopup: () => void;
  closePopup: () => void;
}

const DemoModalContext = createContext<DemoModalContextValue | null>(null);

export function DemoModalProvider({ children }: { children: ReactNode }) {
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>("closed");

  // Lock background page scroll while any modal popup is open
  useEffect(() => {
    if (activeDrawer === "closed") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeDrawer]);

  const openFormPopup = useCallback(() => {
    setActiveDrawer("form");
  }, []);

  const openSoftwarePopup = useCallback(() => {
    setActiveDrawer("software");
  }, []);

  const openContactPopup = useCallback(() => {
    setActiveDrawer("contact");
  }, []);

  const closePopup = useCallback(() => {
    setActiveDrawer("closed");
  }, []);

  return (
    <DemoModalContext.Provider
      value={{
        activeDrawer,
        openFormPopup,
        openSoftwarePopup,
        openContactPopup,
        closePopup,
      }}
    >
      {children}
      <EdgeSwipeHandles />
      <LeftFormPopup />
      <RightSoftwarePopup />
      <ContactModal />
    </DemoModalContext.Provider>
  );
}

export function useDemoModal() {
  const ctx = useContext(DemoModalContext);
  if (!ctx) {
    throw new Error("useDemoModal must be used inside DemoModalProvider");
  }
  return ctx;
}
