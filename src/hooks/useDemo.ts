import { useContext } from 'react';
import { DemoContext } from '../context/Demo.context';

export const useDemo = () => {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error('useDemo debe usarse dentro de un DemoProvider');
  }
  return context;
};
