import { createContext } from 'react';
import type { DemoContextType } from './Demo.types';

export const DemoContext = createContext<DemoContextType | undefined>(
  undefined
);
