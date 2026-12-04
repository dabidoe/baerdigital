const services = [
  {
    id: 'website-content-launch',
    title: 'Launch Campaigns',
    image: '/bremoir-lexington-case.jpg',
    description: 'Campaign concepts, product videos, paid social creative and management, and launch landing pages.',
  },
  {
    id: 'website-app-development',
    title: 'Websites & Custom Software',
    image: '/mythos-project.jpg',
    description: 'Marketing sites, storefronts, and custom AI apps, from the interface to the backend and model integrations.',
  },
  {
    id: 'video-content-production',
    title: 'Video & AI Production',
    image: '/paddock-blade-case.jpg',
    description: 'Drone cinematography, on-location production, and generative video for product films, campaigns, and interactive work.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="cinema-services">
      <div className="cinema-section-inner services-layout">
        <h2 className="section-heading">Services</h2>
        <div className="service-list">
          {services.map(({ id, title, image, description }) => (
            <article className="service-row" id={id} key={id}>
              <div className="service-photo"><img src={image} alt="" loading="lazy" decoding="async" /></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
