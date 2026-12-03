import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

type ProjectSitePreviewProps = {
  name: string;
  website?: string;
  screenshots?: { src: string; alt: string; caption: string }[];
};

export default function ProjectSitePreview({ name, website, screenshots }: ProjectSitePreviewProps) {
  const [open, setOpen] = useState(false);
  return (
    <details className="project-site-preview" onToggle={event => setOpen(event.currentTarget.open)}>
      <summary>{screenshots ? 'Browse captured app screens' : 'Browse the website preview'}</summary>
      {open && (
        <>
          <div className="site-preview-toolbar">
            <span>{screenshots ? 'Product walkthrough · scroll to explore' : 'Live website · scroll to explore'}</span>
            {website && (
              <a href={website} target="_blank" rel="noopener noreferrer">
                Open full site <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
          {screenshots ? (
            <div className="selected-project-site captured-site-preview" role="region" aria-label={`${name} captured preview`} tabIndex={0}>
              {screenshots.map(({ src, alt, caption }) => (
                <figure key={src}>
                  <img src={src} alt={alt} width={1200} height={750} loading="lazy" />
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : website ? (
            <iframe
              className="selected-project-site"
              src={website}
              title={`${name} website preview`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : null}
        </>
      )}
    </details>
  );
}
