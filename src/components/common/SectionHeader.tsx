import React from 'react';
import './section-header.css';

interface SectionHeaderProps {
  icon: React.ReactNode;
  eyebrow?: string;
  title: string;
  description?: string[];
}

export default function SectionHeader({ icon, eyebrow, title, description = [] }: SectionHeaderProps) {
  return (
    <div className="section-header reveal">
      <span className="section-icon" aria-hidden="true">{icon}</span>
      {eyebrow ? <p className="section-eyebrow text">{eyebrow}</p> : null}
      <h2 className="display primary dark heading section-title">{title}</h2>
      <span className="section-rule" aria-hidden="true" />
      {description.length > 0 && (
        <div className="page-description">
          {description.map((text, idx) => <p className="text primary dark" key={idx}>{text}</p>)}
        </div>
      )}
    </div>
  );
}
