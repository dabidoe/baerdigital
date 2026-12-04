import ProjectLinks from './ProjectLinks';
import ProjectThumbnail from './ProjectThumbnail';
import { clientWorkDetails } from './clientWorkDetails';
import { WorkDialog } from './WorkDialog';
import { DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

type ClientCase = {
  id: string;
  name: string;
  caption: string;
  description: string;
  poster: string;
  preview: string;
  film: { title: string; src: string };
  interview?: { title: string; src: string };
  website?: string;
  instagram?: string;
  youtube?: string;
  facebook?: string;
  tiktok?: string;
  results?: { retail: string; listing: string };
};

const cases: ClientCase[] = [
  {
    id: 'bremoir-watches',
    ...clientWorkDetails.bremoir,
    caption: 'The Lexington Product Ad',
    description: 'Bremoir’s Lexington takes its cues from the Chrysler Building. We filmed the launch spot and ran the paid campaign.',
    film: { title: 'Bremoir Lexington product ad', src: 'https://www.youtube-nocookie.com/embed/N1HYHvNQthg' },
    poster: '/bremoir-lexington-case.jpg',
    preview: '/previews/bremoir.mp4',
  },
  {
    id: 'paddock-blade',
    ...clientWorkDetails.paddock,
    caption: 'Agricultural Product Launch · U.S. & Canada',
    description: 'For Paddock Blade’s U.S. and Canadian launch, we filmed the tow-behind cleaner in use on farms and produced five customer interviews. We also managed a six-figure ad campaign across Instagram, Facebook, and TikTok.',
    results: {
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
      {cases.map(({ id, name, caption, description, film, interview, poster, website, instagram, facebook, tiktok, youtube, results, preview }) => (
        <article className="selected-project" id={id} key={id}>
          <WorkDialog slug={id} title={name}>
            <ProjectThumbnail image={poster} name={name} caption={results ? 'Six-figure ad campaign · Over 2× ROAS' : caption} preview={preview} />
            <DialogContent className="cinema-film-dialog selected-project-dialog">
              <DialogTitle>{name}</DialogTitle>
              <p className="case-category">{caption}</p>
              <iframe className="selected-project-player" src={film.src} title={film.title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
              <DialogDescription>{description}</DialogDescription>
              {results && (
                <div className="case-results">
                  <h3>Campaign results</h3>
                  <p><strong>Over 2× return on ad spend (ROAS)</strong> across the full campaign.</p>
                  <p>{results.retail} Paddock Blade is also listed by <a href={results.listing} target="_blank" rel="noopener noreferrer">Rural King</a>.</p>
                </div>
              )}
              <ProjectLinks name={name} website={website} instagram={instagram} facebook={facebook} tiktok={tiktok} youtube={youtube} />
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
