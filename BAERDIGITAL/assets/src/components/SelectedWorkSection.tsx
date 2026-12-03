import ProjectThumbnail from './ProjectThumbnail';
import ProjectLinks from './ProjectLinks';
import ProjectScope from './ProjectScope';
import FeaturedClientWork from './FeaturedClientWork';
import VideoPopup from './VideoPopup';
import { clientWorkDetails } from './clientWorkDetails';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

const projects = [
  {
    name: 'RenovAgent',
    hoverVideo: '/previews/renovagent.mp4',
    caption: 'AI Renovation Planning & Estimating',
    image: '/renovagent-project.jpg',
    description: 'A renovation planning app with room visualization, material estimates, and interactive planning tools.',
    scope: ['Built the web app and room visualization tools.', 'Produced the product demo video.'],
    website: 'https://renovagent.app/',
    preview: 'https://www.youtube-nocookie.com/embed/E97iGaoiMz4',
  },
  {
    name: 'MythOS',
    hoverVideo: '/previews/mythos.mp4',
    localVideo: '/ai-media/mythos-reel.mp4',
    caption: 'AI WORLDBUILDING & INTERACTIVE STORYTELLING',
    image: '/mythos-project.jpg',
    description: 'An interactive storytelling platform for building characters, exploring worlds, and playing through stories.',
    scope: ['Built the web app, character creator, and interactive maps.', 'Connected AI-generated storytelling with the game’s characters and worlds.'],
    website: 'https://www.mythos.quest/',
  },
  {
    name: 'On Record',
    hoverVideo: '/previews/on-record.mp4',
    caption: 'Sports Apparel Storefront',
    image: '/on-record-project.jpg',
    description: 'A sports apparel brand with original shirt designs and a storefront built around fan rivalries.',
    scope: ['Built the brand website and online storefront.', 'Designed original apparel graphics.'],
    website: 'https://onrecord.davebaereastridge.workers.dev/',
    sitePreview: 'Storefront preview',
  },
  {
    name: 'Character Foundry',
    hoverVideo: '/previews/character-foundry.mp4',
    caption: 'AI Character Creation Platform',
    image: 'https://i.ytimg.com/vi/BzZD3ZtrBtg/hqdefault.jpg',
    description: 'A tabletop RPG tool for creating characters, maps, items, and spells.',
    scope: ['Built the web app and product landing page.', 'Produced the demo video.'],
    website: 'https://characterfoundry.pages.dev/',
    preview: 'https://www.youtube-nocookie.com/embed/BzZD3ZtrBtg',
    sitePreview: 'Original Character Foundry demo',
    sitePreviewAnchor: '#features',
  },
];

function AppProject({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="selected-project">
      <Dialog>
        <ProjectThumbnail image={project.image} name={project.name} caption={project.caption} preview={project.hoverVideo} />
        <DialogContent className="cinema-film-dialog selected-project-dialog">
          <DialogTitle>{project.name}</DialogTitle>
          <DialogDescription>{project.description}</DialogDescription>
          <ProjectScope items={project.scope} />
          <ProjectLinks name={project.name} website={project.website} />
          {project.preview && (
            <iframe className="selected-project-player" src={project.preview} title={`${project.name} demo on YouTube`} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          )}
          {project.localVideo && (
            <video className="selected-project-player" controls playsInline preload="none" poster="/ai-media/mythos-reel.jpg" aria-label="MythOS product reel">
              <source src={project.localVideo} type="video/mp4" />
              <track kind="captions" src="/ai-media/mythos-reel.vtt" srcLang="en" label="English" />
            </video>
          )}
          {project.sitePreview && (
            <section className="project-site-preview">
              <h3>{project.sitePreview}</h3>
              <a href={project.website} target="_blank" rel="noopener noreferrer">Open in a new tab</a>
              <iframe className="selected-project-site" src={`${project.website}${project.sitePreviewAnchor ?? ''}`} title={project.sitePreview} loading="lazy" sandbox="allow-scripts allow-same-origin" referrerPolicy="strict-origin-when-cross-origin" />
            </section>
          )}
        </DialogContent>
      </Dialog>
    </article>
  );
}

export default function SelectedWorkSection() {
  const [renovAgent, mythos, onRecord, characterFoundry] = projects;

  return (
    <section id="portfolio" className="selected-work">
      <div className="cinema-section-inner">
        <h2 className="section-heading">Television &amp; Advertising</h2>
        <div className="work-group selected-work-grid project-grid film-work-grid">
          <FeaturedClientWork />
          <VideoPopup vimeoId="707886560" title="Larry King Now" caption="Dominican Sisters Family Health Profile" poster="/larry-king-now.png" preview="/previews/larry-king.mp4" scope={['Produced the Dominican Sisters Family Health profile.']} youtube="https://www.youtube.com/@LarryKing" />
          <VideoPopup vimeoId="707936288" title="Envy" caption="Austrian documentary featuring Julian Schnabel" poster="/envy-documentary.jpg" preview="/previews/envy.mp4" localVideo="/films/envy-excerpt.mp4" scope={['Documentary interview and location footage.']} />
          <VideoPopup vimeoId="1161859590" title={clientWorkDetails.jpMorgan.name} caption="Executive Leadership Series" preview="/previews/jp-morgan.mp4" scope={clientWorkDetails.jpMorgan.scope} website={clientWorkDetails.jpMorgan.website} />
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
  );
}
