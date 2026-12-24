import type { ButtonHTMLAttributes } from 'react';
import { type SvgIconComponent } from '@/components/icon';
import { type LinkComponentProps } from '@/provider/types';

interface CommonButtonProps {
  className?: string;
  label?: string;
  icon?: SvgIconComponent;
  variant?: 'primary' | 'secondary' | 'danger' | 'unaccented' | 'warn';
  size?: 'default' | 'small' | 'large';
  isLoading?: boolean;
  isOutlined?: boolean;
}

export type ButtonProps = CommonButtonProps & ButtonHTMLAttributes<HTMLButtonElement>;
export type ButtonLinkProps = CommonButtonProps & LinkComponentProps;

export type ButtonIconSizeOptions = Pick<CommonButtonProps, 'label' | 'size' | 'isOutlined'>;
