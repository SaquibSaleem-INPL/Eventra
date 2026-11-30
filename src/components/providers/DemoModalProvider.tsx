"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { SwipeDemoPopup } from "@/components/ui/SwipeDemoPopup";
import { FloatingDemoCta } from "@/components/ui/FloatingDemoCta";

type ModalPane = "form" | "software";

interface DemoModalContextValue {
  isOpen: boolean;
  activePane: ModalPane;
  setActivePane: (pane: ModalPane) => void;
  openDemoModal: (pane?: ModalPane) => void;
  closeDemoModal: () => void;
}

const DemoModalContext = createContext<DemoModalContextValue | null>(null);

export function DemoModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activePane, setActivePane] = useState<ModalPane>("software");

  const openDemoModal = useCallback((pane: ModalPane = "software") => {
    setActivePane(pane);
    setIsOpen(true);
  }, []);

  const closeDemoModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <DemoModalContext.Provider
      value={{
        isOpen,
        activePane,
        setActivePane,
        openDemoModal,
        closeDemoModal,
      }}
    >
      {children}
      <FloatingDemoCta />
      <SwipeDemoPopup />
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
