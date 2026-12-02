import { useId } from 'react';
import { DialogTrigger } from './ui/dialog';

interface ProjectThumbnailProps {
  image: string;
  name: string;
  caption: string;
  className?: string;
  action?: string;
}

export default function ProjectThumbnail({ image, name, caption, className = '', action = 'View project' }: ProjectThumbnailProps) {
  const descriptionId = useId();
  return (
    <DialogTrigger asChild>
      <button type="button" className={`selected-project-image project-thumbnail ${className}`} aria-label={`${action}: ${name}`} aria-describedby={descriptionId}>
        <img src={image} alt="" loading="lazy" />
        <span className="work-caption">
          <span className="work-caption-title">{name}</span>
          <span className="work-caption-detail" id={descriptionId}>{caption}</span>
        </span>
      </button>
    </DialogTrigger>
  );
}
