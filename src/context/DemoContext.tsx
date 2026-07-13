import { createContext } from 'react';
// import { useState, type ReactNode } from 'react';
// import { demoSettingsStore } from '../utils/delay.utils';

interface DemoContextType {
  isDelayEnabled: boolean;
  toggleDelay: () => void;
}

export const DemoContext = createContext<DemoContextType | undefined>(
  undefined
);
