"use client";

import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

interface DevEyesState {
  devEyes: boolean;
  setDevEyes: Dispatch<SetStateAction<boolean>>;
}

const DevEyesContext = createContext<DevEyesState>({ devEyes: false, setDevEyes: () => {} });

export function DevEyesProvider({ children }: { children: ReactNode }) {
  const [devEyes, setDevEyes] = useState(false);
  return <DevEyesContext.Provider value={{ devEyes, setDevEyes }}>{children}</DevEyesContext.Provider>;
}

export function useDevEyes() {
  return useContext(DevEyesContext);
}
