import { Check } from 'lucide-react';
import './check-list.css';

interface CheckListProps {
  items: string[];
  className?: string;
}

/** A short list of points, each marked with a check in a tinted circle. */
export default function CheckList({ items, className = '' }: CheckListProps) {
  return (
    <ul className={`check-list ${className}`}>
      {items.map((item, idx) => (
        <li key={idx}>
          <span className="check-list-mark" aria-hidden="true">
            <Check size={12} strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
