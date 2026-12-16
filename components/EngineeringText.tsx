'use client';

import React, { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { FormulaDisplay } from './FormulaDisplay';
import { tokenizeEngineeringProse } from '@/lib/text-format';

interface EngineeringTextProps {
  text: string;
  markdown?: boolean;
  className?: string;
}

function renderFormattedNodes(text: string, keyPrefix: string): React.ReactNode {
  const segments = tokenizeEngineeringProse(text);
  return segments.map((seg, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (seg.type === 'sub') {
      return (
        <sub key={key} className="text-[0.75em] leading-none align-baseline relative top-[0.2em]">
          {seg.value}
        </sub>
      );
    }
    if (seg.type === 'sup') {
      return (
        <sup key={key} className="text-[0.75em] leading-none align-baseline relative -top-[0.35em]">
          {renderFormattedNodes(seg.value, `${key}-sup`)}
        </sup>
      );
    }
    if (seg.type === 'mathInline') {
      return <FormulaDisplay key={key} latex={seg.value} />;
    }
    if (seg.type === 'mathBlock') {
      return (
        <span key={key} className="block my-2 p-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
          <FormulaDisplay latex={seg.value} block />
        </span>
      );
    }
    return <React.Fragment key={key}>{seg.value}</React.Fragment>;
  });
}

function formatChildren(children: React.ReactNode, prefix: string): React.ReactNode {
  return React.Children.map(children, (child, index) => {
    if (typeof child === 'string') {
      return renderFormattedNodes(child, `${prefix}-${index}`);
    }
    return child;
  });
}

export function EngineeringText({
  text,
  markdown = false,
  className = '',
}: EngineeringTextProps) {
  const renderedInline = useMemo(() => {
    if (markdown) return null;
    return renderFormattedNodes(text, 'eng');
  }, [text, markdown]);

  if (!markdown) {
    return <span className={className}>{renderedInline}</span>;
  }

  return (
    <div className={`engineering-markdown ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          p: ({ children }) => <p>{formatChildren(children, 'md-p')}</p>,
          li: ({ children }) => <li>{formatChildren(children, 'md-li')}</li>,
          strong: ({ children }) => <strong>{formatChildren(children, 'md-strong')}</strong>,
          em: ({ children }) => <em>{formatChildren(children, 'md-em')}</em>,
          td: ({ children }) => <td>{formatChildren(children, 'md-td')}</td>,
          th: ({ children }) => <th>{formatChildren(children, 'md-th')}</th>,
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
