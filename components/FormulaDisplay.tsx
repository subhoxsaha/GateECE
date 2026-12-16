'use client';

import React, { useMemo } from 'react';
import katex from 'katex';

interface FormulaDisplayProps {
  latex: string;
  block?: boolean;
  className?: string;
}

export function FormulaDisplay({ latex, block = false, className = '' }: FormulaDisplayProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, block]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
