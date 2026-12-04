import { Facebook, Globe, Instagram, Music2, Youtube } from 'lucide-react';

export default function ProjectLinks({ name, website, instagram, facebook, tiktok, youtube }: { name: string; website?: string; instagram?: string; facebook?: string; tiktok?: string; youtube?: string }) {
  return (
    <div className="project-links">
      {website && (
        <a href={website} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} website in a new tab`} title="Website">
          <Globe size={20} aria-hidden="true" />
        </a>
      )}
      {instagram && (
        <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} on Instagram in a new tab`} title="Instagram">
          <Instagram size={20} aria-hidden="true" />
        </a>
      )}
      {facebook && (
        <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} on Facebook in a new tab`} title="Facebook">
          <Facebook size={20} aria-hidden="true" />
        </a>
      )}
      {tiktok && (
        <a href={tiktok} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} on TikTok in a new tab`} title="TikTok">
          <Music2 size={20} aria-hidden="true" />
        </a>
      )}
      {youtube && (
        <a href={youtube} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} on YouTube in a new tab`} title="YouTube">
          <Youtube size={20} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
