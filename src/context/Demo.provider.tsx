import { useState, type ReactNode } from 'react';
import { demoSettingsStore } from '../utils/delay.utils';
import { DemoContext } from './Demo.context';

export const DemoProvider = ({ children }: { children: ReactNode }) => {
  const [isDelayEnabled, setIsDelayEnabled] = useState(
    demoSettingsStore.isDelayEnabled
  );

  const toggleDelay = () => {
    setIsDelayEnabled((prev) => {
      const nextValue = !prev;
      demoSettingsStore.isDelayEnabled = nextValue;
      return nextValue;
    });
  };

  return (
    <DemoContext.Provider value={{ isDelayEnabled, toggleDelay }}>
      {children}
    </DemoContext.Provider>
  );
};
