import ProjectThumbnail from './ProjectThumbnail';
import ProjectLinks from './ProjectLinks';
import ProjectScope from './ProjectScope';
import FeaturedClientWork from './FeaturedClientWork';
import VideoPopup from './VideoPopup';
import ProjectSitePreview from './ProjectSitePreview';
import { ProjectShareLink, WorkDialog, WorkDialogProvider } from './WorkDialog';
import { clientWorkDetails } from './clientWorkDetails';
import { DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

type AppProjectDetails = {
  slug: string;
  name: string;
  hoverVideo: string;
  caption: string;
  image: string;
  description: string;
  scope: string[];
  value: string;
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
    description: 'A web app for visualizing renovations, choosing finishes, and estimating materials.',
    scope: ['Built the room visualization, materials, and estimating workflows.', 'Produced the product demo video.'],
    value: 'Homeowners can see a possible result and turn it into a plan in the same place, without starting over in a spreadsheet.',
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
    description: 'A platform for building worlds, creating characters, and playing narrative games in the browser.',
    scope: ['Built the web app, character creator, and interactive maps.', 'Connected AI-driven narration with the game’s characters and persistent world state.'],
    value: 'Players’ choices can change what the world and its characters remember, rather than resetting the story after each interaction.',
    website: 'https://www.mythos.quest/',
  },
  {
    slug: 'on-record',
    name: 'On Record',
    hoverVideo: '/previews/on-record.mp4',
    caption: 'Sports Apparel Storefront',
    image: '/on-record-project.jpg',
    description: 'A sports apparel brand with original shirt designs built around fan rivalries.',
    scope: ['Designed the apparel graphics.', 'Built the online storefront and organized the collection by rivalry.'],
    value: 'The graphics, product pages, and storefront share the same point of view. Fans can find a design that speaks to their team without digging through a generic catalog.',
    website: 'https://onrecord.davebaereastridge.workers.dev/',
  },
  {
    slug: 'character-foundry',
    name: 'Character Foundry',
    hoverVideo: '/previews/character-foundry.mp4',
    caption: 'AI Character Creation Platform',
    image: 'https://i.ytimg.com/vi/BzZD3ZtrBtg/hqdefault.jpg',
    description: 'A tabletop RPG tool for creating characters, maps, items, and spells.',
    scope: ['Built the web app and product landing page.', 'Produced a promotional video showing how the tools work.'],
    value: 'Game masters can create and organize game-ready assets together, instead of moving between separate image and campaign tools.',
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
          <DialogDescription>{project.description}</DialogDescription>
          <ProjectScope items={project.scope} value={project.value} />
          <ProjectShareLink slug={project.slug} />
          {project.website && <ProjectLinks name={project.name} website={project.website} />}
          {(project.website || project.screenshots) && (
            <ProjectSitePreview name={project.name} website={project.website} screenshots={project.screenshots} />
          )}
          {project.preview && (
            <iframe className="selected-project-player" src={project.preview} title={`${project.name} demo on YouTube`} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          )}
          {project.localVideo && (
            <video className="selected-project-player" controls playsInline preload="none" poster="/ai-media/mythos-reel.jpg" aria-label="MythOS product reel">
              <source src={project.localVideo} type="video/mp4" />
              <track kind="captions" src="/ai-media/mythos-reel.vtt" srcLang="en" label="English" />
            </video>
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
              description="A broadcast profile of the Dominican Sisters Family Health team and its home-care work."
              poster="/larry-king-now.png"
              preview="/previews/larry-king.mp4"
              localVideo="/films/larry-king-now.mp4"
              scope={['Produced the healthcare profile and filmed interviews and home-care footage on location.']}
              value="The segment showed what care looks like in a patient’s home, putting the people and day-to-day work at the center of the story."
              youtube="https://www.youtube.com/@LarryKing"
            />
            <VideoPopup
              slug="envy"
              vimeoId="707936288"
              title="Envy"
              caption="Austrian documentary featuring Julian Schnabel"
              description="An Austrian documentary featuring Julian Schnabel. This excerpt includes a Four Seasons interview and a look at $uperHubs, Sandra Navidi’s book on the networks behind global finance."
              poster="/envy-documentary.jpg"
              preview="/previews/envy.mp4"
              localVideo="/films/envy-excerpt.mp4"
              scope={['Shot documentary interview and location footage.']}
              value="The location and detail shots establish the world the interview is talking about, so the story can move beyond a talking head."
              related={{ title: 'Motherhood in Finance', href: 'https://vimeo.com/677281820', description: 'A separate CBS documentary excerpt about motherhood in competitive finance.' }}
            />
            <VideoPopup
              slug="jp-morgan"
              vimeoId="1161859590"
              title={clientWorkDetails.jpMorgan.name}
              caption="Executive Leadership Series"
              description="Executive interviews recorded at J.P. Morgan’s Global Technology Expo."
              preview="/previews/jp-morgan.mp4"
              scope={clientWorkDetails.jpMorgan.scope}
              value="The team came away with edited leadership interviews they could use for internal communications and promotional cuts."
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
            </div>
          </section>
        </div>
      </section>
    </WorkDialogProvider>
  );
}
