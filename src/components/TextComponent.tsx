import React from 'react';

// This wrapper preserves literal suggestions without collapsing into 'string'
type LiteralUnion<T extends string> = T | (string & {});

interface TextComponentProps {
  // VS Code will show 'Heading', 'Paragraph', and 'Caption' as a dropdown.
  // However, it will accept any plain text string at runtime.
  variant?: LiteralUnion<'Heading' | 'Paragraph' | 'Caption'>;
  children: React.ReactNode;
}

export const TextComponent: React.FC<TextComponentProps> = ({ variant = 'Paragraph', children }) => {
  return (
    <span className={`text-style-${variant.toLowerCase()}`}>
      {children}
    </span>
  );
};
