/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";

const AppReadyContext = createContext(false);

export const AppReadyProvider = ({ value, children }) => (
  <AppReadyContext.Provider value={value}>{children}</AppReadyContext.Provider>
);

export const useAppReady = () => useContext(AppReadyContext);
