import ProjectThumbnail from './ProjectThumbnail';
import ProjectLinks from './ProjectLinks';
import FeaturedClientWork from './FeaturedClientWork';
import VideoPopup from './VideoPopup';
import ProjectSitePreview from './ProjectSitePreview';
import { WorkDialog, WorkDialogProvider } from './WorkDialog';
import { clientWorkDetails } from './clientWorkDetails';
import { DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

type AppProjectDetails = {
  slug: string;
  name: string;
  hoverVideo: string;
  caption: string;
  image: string;
  description: string;
  website?: string;
  preview?: string;
  localVideo?: string;
  screenshots?: { src: string; alt: string; caption: string }[];
};

const projects: AppProjectDetails[] = [
  {
    slug: 'renovagent',
    name: 'RenovAgent',
    hoverVideo: '/previews/renovagent.mp4',
    caption: 'AI Renovation Planning & Estimating',
    image: '/renovagent-project.jpg',
    description: 'We built RenovAgent so homeowners can preview finishes on a photo of their room and turn those choices into a materials estimate.',
    preview: 'https://www.youtube-nocookie.com/embed/E97iGaoiMz4',
    screenshots: [
      { src: '/site-previews/renovagent-samples.jpg', alt: 'RenovAgent sample-room picker', caption: 'Start with a room photo or a sample room.' },
      { src: '/site-previews/renovagent-workspace.jpg', alt: 'Room comparison with paint and flooring controls', caption: 'Compare finishes and build a plan as you go.' },
      { src: '/site-previews/renovagent-furniture.jpg', alt: 'Kitchen redesign workspace with visual comparison', caption: 'Try design directions before committing to materials.' },
    ],
  },
  {
    slug: 'mythos',
    name: 'MythOS',
    hoverVideo: '/previews/mythos.mp4',
    localVideo: '/ai-media/mythos-reel.mp4',
    caption: 'AI Worldbuilding & Interactive Storytelling',
    image: '/mythos-project.jpg',
    description: 'A browser-based world builder and narrative game engine. Create characters and play through stories where people remember what you did.',
    website: 'https://www.mythos.quest/',
  },
  {
    slug: 'on-record',
    name: 'On Record',
    hoverVideo: '/previews/on-record.mp4',
    caption: 'Sports Apparel Storefront',
    image: '/on-record-project.jpg',
    description: 'We designed the shirts and built an online storefront organized around sports rivalries.',
    website: 'https://onrecord.davebaereastridge.workers.dev/',
  },
  {
    slug: 'character-foundry',
    name: 'Character Foundry',
    hoverVideo: '/previews/character-foundry.mp4',
    caption: 'AI Character Creation Platform',
    image: 'https://i.ytimg.com/vi/BzZD3ZtrBtg/hqdefault.jpg',
    description: 'A browser tool we built for tabletop game masters to create and organize characters, maps, items, and spells for their campaigns.',
    website: 'https://characterfoundry.pages.dev/',
    preview: 'https://www.youtube-nocookie.com/embed/BzZD3ZtrBtg',
  },
];

function AppProject({ project }: { project: AppProjectDetails }) {
  return (
    <article className="selected-project" id={project.slug}>
      <WorkDialog slug={project.slug} title={project.name}>
        <ProjectThumbnail image={project.image} name={project.name} caption={project.caption} preview={project.hoverVideo} />
        <DialogContent className="cinema-film-dialog selected-project-dialog">
          <DialogTitle>{project.name}</DialogTitle>
          {project.preview && (
            <iframe className="selected-project-player" src={project.preview} title={`${project.name} demo on YouTube`} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          )}
          {project.localVideo && (
            <video className="selected-project-player" controls playsInline preload="none" poster="/ai-media/mythos-reel.jpg" aria-label="MythOS product reel">
              <source src={project.localVideo} type="video/mp4" />
              <track kind="captions" src="/ai-media/mythos-reel.vtt" srcLang="en" label="English" />
            </video>
          )}
          <DialogDescription>{project.description}</DialogDescription>
          {project.website && <ProjectLinks name={project.name} website={project.website} />}
          {(project.website || project.screenshots) && (
            <ProjectSitePreview name={project.name} website={project.website} screenshots={project.screenshots} />
          )}
        </DialogContent>
      </WorkDialog>
    </article>
  );
}

export default function SelectedWorkSection() {
  const [renovAgent, mythos, onRecord, characterFoundry] = projects;

  return (
    <WorkDialogProvider>
      <section id="portfolio" className="selected-work">
        <div className="cinema-section-inner">
          <h2 className="section-heading">Television &amp; Advertising</h2>
          <div className="work-group selected-work-grid project-grid film-work-grid">
            <FeaturedClientWork />
            <VideoPopup
              slug="larry-king-now"
              vimeoId="707886560"
              title="Larry King Now"
              caption="Dominican Sisters Family Health Profile"
              description="We produced and filmed this Larry King Now segment on the Dominican Sisters Family Health team, following clinicians into patients’ homes."
              poster="/larry-king-now.png"
              preview="/previews/larry-king.mp4"
              localVideo="/films/larry-king-now-audio.mp4"
              playOnOpen={false}
              showLink="https://www.imdb.com/title/tt2322438/"
            />
            <VideoPopup
              slug="envy"
              vimeoId="707936288"
              title="Envy"
              caption="Austrian documentary featuring Julian Schnabel"
              description="An Austrian documentary featuring Julian Schnabel. We filmed interviews and location footage, including the Four Seasons sequence in this excerpt."
              poster="/envy-documentary.jpg"
              preview="/previews/envy.mp4"
              localVideo="/films/envy-excerpt.mp4"
              related={{ title: 'Motherhood in Finance', href: 'https://vimeo.com/677281820', description: 'A separate CBS documentary excerpt about motherhood in competitive finance.' }}
            />
            <VideoPopup
              slug="jp-morgan"
              vimeoId="1161859590"
              title={clientWorkDetails.jpMorgan.name}
              caption="Executive Leadership Series"
              description="We filmed multi-camera interviews at J.P. Morgan’s Global Technology Expo and edited them for internal communications and promotion."
              preview="/previews/jp-morgan.mp4"
              website={clientWorkDetails.jpMorgan.website}
            />
          </div>
          <section className="work-group" aria-labelledby="software-work">
            <h2 id="software-work" className="section-heading">Software &amp; interactive</h2>
            <p className="portfolio-ai-link"><a href="/ai">Explore our AI films and interactive work ↗</a></p>
            <div className="selected-work-grid project-grid">
              <AppProject project={renovAgent} />
              <AppProject project={mythos} />
              <AppProject project={characterFoundry} />
              <AppProject project={onRecord} />
              <article className="selected-project" id="dogmaticon">
                <a className="selected-project-image project-thumbnail" href="/ai#dogmaticon" aria-label="View project: Dogmaticon">
                  <img src="/ai-media/dogmaticon-home.jpg" alt="" loading="lazy" />
                  <span className="work-caption">
                    <span className="work-caption-title">Dogmaticon</span>
                    <span className="work-caption-detail">AI argument analysis experiment</span>
                  </span>
                </a>
              </article>
            </div>
          </section>
        </div>
      </section>
    </WorkDialogProvider>
  );
}
