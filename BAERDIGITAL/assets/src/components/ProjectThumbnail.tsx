import { useEffect, useId, useRef, useState } from 'react';
import type { HTMLAttributes } from 'react';
import { DialogTrigger } from './ui/dialog';

interface ProjectThumbnailProps {
  image: string;
  name: string;
  caption: string;
  className?: string;
  action?: string;
  preview?: string;
  href?: string;
}

export default function ProjectThumbnail({ image, name, caption, className = '', action = 'View project', preview, href }: ProjectThumbnailProps) {
  const descriptionId = useId();
  const button = useRef<HTMLButtonElement>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [touchVisible, setTouchVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);

  useEffect(() => {
    const element = link.current ?? button.current;
    if (!preview || !element) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touch = window.matchMedia('(hover: none)');
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    let observer: IntersectionObserver | undefined;

    const update = () => {
      const allowed = !motion.matches && !connection?.saveData;
      setMotionAllowed(allowed);
      setTouchVisible(false);
      observer?.disconnect();
      if (allowed && touch.matches && 'IntersectionObserver' in window) {
        observer = new IntersectionObserver(([entry]) => {
          setTouchVisible(entry.isIntersecting && entry.intersectionRatio >= 0.65);
        }, { threshold: 0.65 });
        observer.observe(element);
      }
    };

    update();
    motion.addEventListener('change', update);
    touch.addEventListener('change', update);
    connection?.addEventListener('change', update);
    return () => {
      observer?.disconnect();
      motion.removeEventListener('change', update);
      touch.removeEventListener('change', update);
      connection?.removeEventListener('change', update);
    };
  }, [preview, href]);

  const active = motionAllowed && (hovered || keyboardFocused || touchVisible);

  const interaction: HTMLAttributes<HTMLElement> = {
    className: `selected-project-image project-thumbnail ${className}`,
    'aria-label': `${action}: ${name}`,
    'aria-describedby': descriptionId,
    onPointerEnter: preview ? event => setHovered(event.pointerType === 'mouse') : undefined,
    onPointerLeave: preview ? () => setHovered(false) : undefined,
    onFocus: preview ? event => setKeyboardFocused(event.currentTarget.matches(':focus-visible')) : undefined,
    onBlur: preview ? () => setKeyboardFocused(false) : undefined,
    onClick: preview ? () => {
      setHovered(false);
      setKeyboardFocused(false);
      setTouchVisible(false);
    } : undefined,
  };
  const content = (
    <>
      <img src={image} alt="" loading="lazy" />
      {preview && active && <ThumbnailPreview src={preview} />}
      <span className="work-caption">
        <span className="work-caption-title">{name}</span>
        <span className="work-caption-detail" id={descriptionId}>{caption}</span>
      </span>
    </>
  );

  if (href) return <a ref={link} href={href} {...interaction}>{content}</a>;
  return (
    <DialogTrigger asChild>
      <button ref={button} type="button" {...interaction}>{content}</button>
    </DialogTrigger>
  );
}

function ThumbnailPreview({ src }: { src: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <video
      className={`project-thumbnail-preview${playing ? ' is-playing' : ''}`}
      src={src}
      autoPlay
      muted
      playsInline
      loop
      preload="none"
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      onError={() => setPlaying(false)}
    />
  );
}
