import React from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';

const KEYWORDS = [
  'Java Full-Stack',
  'AI Application Developer',
  'AIAlgoCoach',
  'ArogyaMitra',
  'VSK AI Connect',
  'VVIT Internal Hackathon',
  'Top 40',
  'Topper 1%',
  '2,337 problems',
  '263 problems',
  'Programming in Java',
  'IIT Kharagpur',
  'Spring Boot',
  'Spring AI',
  'LangChain4j',
];

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function highlightKeywords(text: string) {
  if (typeof text !== 'string') return text;

  const sortedKeywords = [...KEYWORDS].sort((a, b) => b.length - a.length);
  const regex = new RegExp(`(${sortedKeywords.map(escapeRegExp).join('|')})`, 'gi');

  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) => {
        const isKeyword = sortedKeywords.some((k) => k.toLowerCase() === part.toLowerCase());
        if (isKeyword) {
          return (
            <span key={i} className="text-[#38BDF8] font-semibold">
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function PremiumMarkdown({
  content,
  className = '',
  compact = false,
}: {
  content: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`prose prose-invert max-w-[65ch] mx-auto ${
        compact
          ? 'prose-sm md:prose-base prose-p:leading-relaxed prose-p:mb-3 prose-li:leading-relaxed prose-li:mb-1.5'
          : 'prose-lg prose-p:leading-loose prose-p:mb-8 prose-li:leading-loose prose-li:mb-4'
      } prose-p:text-slate-300 prose-li:text-slate-300 prose-headings:text-foreground prose-a:text-[#38BDF8] hover:prose-a:text-cyan-300 prose-strong:text-white prose-strong:font-semibold ${className}`}
    >
      <ReactMarkdown
        components={{
          p: ({ children }) => {
            const processChildren = (kids: React.ReactNode): React.ReactNode => {
              return React.Children.map(kids, (child): React.ReactNode => {
                if (typeof child === 'string') return highlightKeywords(child);
                if (React.isValidElement<{ children?: React.ReactNode }>(child) && child.props?.children) {
                  return React.cloneElement(child, {
                    children: processChildren(child.props.children),
                  });
                }
                return child;
              });
            };
            return (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`${
                  compact ? 'mb-3 text-sm md:text-[15px] leading-relaxed' : 'mb-10 text-lg leading-loose'
                } text-slate-300 last:mb-0`}
              >
                {processChildren(children)}
              </motion.p>
            );
          },
          h1: ({ children }) => (
            <h1 className={`${compact ? 'text-2xl mb-3' : 'text-4xl md:text-5xl mb-6'} font-bold tracking-tight`}>
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className={`${compact ? 'text-lg mb-2 mt-3' : 'text-3xl mb-4 mt-8'} font-bold tracking-tight`}>
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className={`${compact ? 'text-base mb-2 mt-2' : 'text-2xl mb-4 mt-6'} font-bold tracking-tight`}>
              {children}
            </h3>
          ),
          ul: ({ children }) => <ul className={`${compact ? 'space-y-1.5 mb-3' : 'space-y-3 mb-6'}`}>{children}</ul>,
          li: ({ children }) => {
            return (
              <li className={`flex gap-3 ${compact ? 'text-sm md:text-[15px] leading-relaxed' : ''}`}>
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                <span className="flex-1">{children}</span>
              </li>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
