import ProjectLinks from './ProjectLinks';
import ProjectThumbnail from './ProjectThumbnail';
import ProjectScope from './ProjectScope';
import { clientWorkDetails } from './clientWorkDetails';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

const cases = [
  {
    id: 'bremoir-watches',
    ...clientWorkDetails.bremoir,
    caption: 'The Lexington Product Ad',
    description: 'An Art Deco watch inspired by the Chrysler Building.',
    film: { title: 'Bremoir Lexington product ad', src: 'https://www.youtube-nocookie.com/embed/N1HYHvNQthg' },
    poster: '/bremoir-lexington-case.jpg',
  },
  {
    id: 'paddock-blade',
    ...clientWorkDetails.paddock,
    caption: 'U.S. Launch for an Agricultural Product',
    description: 'We helped introduce Paddock Blade to U.S. horse owners and farm operators. The tow-behind cleaner picks up manure in the field, replacing a job typically done by hand.',
    retailer: { name: 'Rural King', url: 'https://www.ruralking.com/paddock-blade-american-made-horse-paddock-cleaner-barn-red-pbred3rtl' },
    film: { title: 'Paddock Blade product demo', src: 'https://www.youtube-nocookie.com/embed/pD4u4mPgwjk' },
    interview: { title: 'Paddock Blade interview excerpt', src: 'https://player.vimeo.com/video/883016515' },
    poster: '/paddock-blade-case.jpg',
  },
];

export default function FeaturedClientWork() {
  return (
    <>
      {cases.map(({ id, name, caption, description, scope, film, interview, poster, website, instagram, youtube, retailer }) => (
        <article className="selected-project" id={id} key={id}>
          <Dialog>
            <ProjectThumbnail image={poster} name={name} caption={caption} />
            <DialogContent className="cinema-film-dialog selected-project-dialog">
              <DialogTitle>{name}</DialogTitle>
              <p className="case-category">{caption}</p>
              <DialogDescription>{description}</DialogDescription>
              <ProjectScope items={scope} />
              {retailer && (
                <div className="case-retail">
                  <h3>U.S. retail</h3>
                  <p>Paddock Blade is listed by <a href={retailer.url} target="_blank" rel="noopener noreferrer">{retailer.name}</a>.</p>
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
          </Dialog>
        </article>
      ))}
    </>
  );
}
