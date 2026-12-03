import ProjectLinks from './ProjectLinks';
import ProjectThumbnail from './ProjectThumbnail';
import ProjectScope from './ProjectScope';
import { clientWorkDetails } from './clientWorkDetails';
import { ProjectShareLink, WorkDialog } from './WorkDialog';
import { DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

type ClientCase = {
  id: string;
  name: string;
  caption: string;
  description: string;
  scope: string[];
  value: string;
  poster: string;
  preview: string;
  film: { title: string; src: string };
  interview?: { title: string; src: string };
  website?: string;
  instagram?: string;
  youtube?: string;
  results?: { sales: string; context: string; retail: string; listing: string };
};

const cases: ClientCase[] = [
  {
    id: 'bremoir-watches',
    ...clientWorkDetails.bremoir,
    caption: 'The Lexington Product Ad',
    description: 'An Art Deco watch inspired by the Chrysler Building.',
    film: { title: 'Bremoir Lexington product ad', src: 'https://www.youtube-nocookie.com/embed/N1HYHvNQthg' },
    poster: '/bremoir-lexington-case.jpg',
    preview: '/previews/bremoir.mp4',
    value: 'The watch’s Art Deco details became the story of the launch, with a product film and a paid campaign built around it.',
  },
  {
    id: 'paddock-blade',
    ...clientWorkDetails.paddock,
    caption: 'Agricultural Product Launch · U.S. & Canada',
    description: 'We supported Paddock Blade’s U.S. and Canadian launch. The tow-behind cleaner helps horse owners and farm operators pick up manure in the field instead of raking by hand.',
    value: 'Prospective buyers could see what the Blade did on real farms and hear from the people who used it before deciding whether it fit their operation.',
    results: {
      sales: '200% sales increase',
      context: 'Reported following the U.S. and Canadian rollout.',
      retail: 'The rollout expanded retail reach to Walmart and Tractor Supply.',
      listing: 'https://www.ruralking.com/paddock-blade-american-made-horse-paddock-cleaner-barn-red-pbred3rtl',
    },
    film: { title: 'Paddock Blade product demo', src: 'https://www.youtube-nocookie.com/embed/pD4u4mPgwjk' },
    interview: { title: 'Paddock Blade interview excerpt', src: 'https://player.vimeo.com/video/883016515' },
    poster: '/paddock-blade-case.jpg',
    preview: '/previews/paddock-blade-tow.mp4',
  },
];

export default function FeaturedClientWork() {
  return (
    <>
      {cases.map(({ id, name, caption, description, scope, value, film, interview, poster, website, instagram, youtube, results, preview }) => (
        <article className="selected-project" id={id} key={id}>
          <WorkDialog slug={id} title={name}>
            <ProjectThumbnail image={poster} name={name} caption={caption} preview={preview} />
            <DialogContent className="cinema-film-dialog selected-project-dialog">
              <DialogTitle>{name}</DialogTitle>
              <p className="case-category">{caption}</p>
              <DialogDescription>{description}</DialogDescription>
              <ProjectScope items={scope} value={value} />
              <ProjectShareLink slug={id} />
              {results && (
                <div className="case-results">
                  <h3>Launch results</h3>
                  <p><strong>{results.sales}</strong> {results.context}</p>
                  <p>{results.retail} Paddock Blade is also listed by <a href={results.listing} target="_blank" rel="noopener noreferrer">Rural King</a>.</p>
                </div>
              )}
              <ProjectLinks name={name} website={website} instagram={instagram} youtube={youtube} />
              <iframe className="selected-project-player" src={film.src} title={film.title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
              {interview && (
                <details className="case-demo">
                  <summary>Watch an interview excerpt</summary>
                  <iframe className="selected-project-player" src={interview.src} title={interview.title} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
                </details>
              )}
            </DialogContent>
          </WorkDialog>
        </article>
      ))}
    </>
  );
}
