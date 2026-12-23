import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Briefcase, Building2, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { ContentContext } from '../../context/content/ContentContext';
import SectionHeader from '../common/SectionHeader';
import CheckList from '../common/CheckList';
import './experience.css';

interface CardProps {
  date: string;
  title: string;
  subtitle: string;
  highlights: string[];
  current: boolean;
}

const Card = ({ date, title, subtitle, highlights, current }: CardProps) => {
  return (
    <div className={`card ${current ? 'card-current' : ''}`}>
      <div className="card-header">
        <span className="card-date text">
          <CalendarDays size={14} aria-hidden="true" />
          {date}
        </span>
        <p className="card-title display">{title}</p>
        <p className="card-subtitle text">
          <Building2 size={16} aria-hidden="true" />
          {subtitle}
        </p>
      </div>
      <div className="card-body">
        <CheckList className="card-highlights" items={highlights} />
      </div>
    </div>
  )
}

export default function Experience() {
  const scrollRef = useRef<HTMLUListElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const content = useContext(ContentContext);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons, content.experiences]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector('li');
    const step = card ? card.getBoundingClientRect().width : 320;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scrollRef.current) {
      setIsDragging(true);
      setStartX(e.pageX - scrollRef.current.offsetLeft);
      setScrollLeft(scrollRef.current.scrollLeft);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Adjust scroll speed
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByCard(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByCard(-1);
    }
  };

  return (
    <section id="Experience">
      <SectionHeader
        icon={<Briefcase size={24} />}
        eyebrow="Where I've worked"
        title="My Experience"
        description={content.experience_description}
      />
      <div className="card-list-container reveal">
        <button
          type="button"
          className="carousel-button prev"
          onClick={() => scrollByCard(-1)}
          disabled={!canScrollPrev}
          aria-label="Previous experience"
        >
          <ChevronLeft size={22} />
        </button>
        <ul
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp} // Stop dragging if mouse leaves the element
          onScroll={updateScrollButtons}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          aria-label="Work experience, scroll horizontally"
          className={`card-list ${isDragging ? 'dragging' : ''}`}
        >
          {content.experiences.map((experience, idx) => {
            return (
              <li key={idx}>
                <Card
                  date={`${experience.dates.start} – ${experience.dates.end}`}
                  title={experience.title}
                  subtitle={experience.company}
                  highlights={experience.highlights}
                  current={experience.dates.end.toLowerCase() === 'current'}
                />
              </li>
            )
          })}
        </ul>
        <button
          type="button"
          className="carousel-button next"
          onClick={() => scrollByCard(1)}
          disabled={!canScrollNext}
          aria-label="Next experience"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  )
}
