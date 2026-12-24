import { type ReactNode } from 'react';
import './styles.css';

export const FormButtonGroup = ({ children }: { children: ReactNode }) => {
  return (
    <div className="form-buttonGroup">
      {children}
    </div>
  );
};
