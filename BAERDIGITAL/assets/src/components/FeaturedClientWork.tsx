import ProjectLinks from './ProjectLinks';
import ProjectThumbnail from './ProjectThumbnail';
import { clientWorkDetails } from './clientWorkDetails';
import { WorkDialog } from './WorkDialog';
import { DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

const paddockVideos = [
  { id: 'feu-bok0V1s', title: 'Bill', detail: 'Customer Story' },
  { id: 'N8zVzfS5NT4', title: 'Matthew', detail: 'Customer Story' },
  { id: 'fjyzmVHjlI4', title: 'Touch of Magic Stables', detail: 'Horse and Pasture Health' },
  { id: 'zryezyzBzZA', title: 'Bluemont Animal Sanctuary', detail: 'How to Keep Horse Paddocks Clean' },
];

type ClientCase = {
  id: string;
  name: string;
  caption: string;
  description: string;
  poster: string;
  preview: string;
  film?: { title: string; src: string };
  videos?: typeof paddockVideos;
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
    caption: 'Product Launch',
    description: 'For Paddock Blade’s U.S. and Canadian launch, we filmed the tow-behind cleaner in use on farms and produced five customer interviews. We also managed a six-figure ad campaign across Instagram, Facebook, and TikTok.',
    results: {
      retail: 'The rollout expanded retail reach to Walmart and Tractor Supply.',
      listing: 'https://www.ruralking.com/paddock-blade-american-made-horse-paddock-cleaner-barn-red-pbred3rtl',
    },
    videos: paddockVideos,
    poster: '/paddock-blade-case.jpg',
    preview: '/previews/paddock-blade-tow.mp4',
  },
];

export default function FeaturedClientWork() {
  return (
    <>
      {cases.map(({ id, name, caption, description, film, videos, poster, website, instagram, facebook, tiktok, youtube, results, preview }) => (
        <article className="selected-project" id={id} key={id}>
          <WorkDialog slug={id} title={name}>
            <ProjectThumbnail image={poster} name={name} caption={caption} preview={preview} />
            <DialogContent className="cinema-film-dialog selected-project-dialog">
              <DialogTitle>{name}</DialogTitle>
              <p className="case-category">{caption}</p>
              {film && <iframe className="selected-project-player" src={film.src} title={film.title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
              <DialogDescription>{description}</DialogDescription>
              {results && (
                <div className="case-results">
                  <h3>Campaign results</h3>
                  <p><strong>Over 2× return on ad spend (ROAS)</strong> across the full campaign.</p>
                  <p>{results.retail} Paddock Blade is also listed by <a href={results.listing} target="_blank" rel="noopener noreferrer">Rural King</a>.</p>
                </div>
              )}
              <ProjectLinks name={name} website={website} instagram={instagram} facebook={facebook} tiktok={tiktok} youtube={youtube} />
              {videos && (
                <section className="case-videos" aria-labelledby={`${id}-videos`}>
                  <h3 id={`${id}-videos`}>Videos</h3>
                  <ul className="case-video-grid">
                    {videos.map(video => (
                      <li key={video.id}>
                        <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
                          <img src={`/paddock-blade/${video.id}.jpg`} alt="" width="640" height="360" loading="lazy" decoding="async" />
                          <span className="case-video-title">{video.title}</span>
                          <span className="case-video-detail">{video.detail}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </DialogContent>
          </WorkDialog>
        </article>
      ))}
    </>
  );
}
