import { ComponentProps } from 'react';

export default function ExternalLink({ children, ...props }: ComponentProps<'a'>) {
  return <a {...props} target="_blank" rel="noopener noreferrer">{children}</a>;
}
