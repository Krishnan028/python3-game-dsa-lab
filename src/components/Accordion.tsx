import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface AccordionProps {
  id?: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

export const Accordion: React.FC<AccordionProps> = ({
  id,
  title,
  subtitle,
  icon,
  isOpen,
  onToggle,
  children
}) => {
  return (
    <section id={id} className="accordion" aria-label={title}>
      <button
        type="button"
        className="accordion-trigger"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span className="accordion-left">
          <span className="accordion-icon">{icon}</span>
          <span className="accordion-titles">
            <span className="accordion-title">{title}</span>
            <span className="accordion-sub">{subtitle}</span>
          </span>
        </span>
        <span className="accordion-right">
          <span className="accordion-state-pill">{isOpen ? 'Hide' : 'Open'}</span>
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>
      {isOpen && <div className="accordion-body">{children}</div>}
    </section>
  );
};
