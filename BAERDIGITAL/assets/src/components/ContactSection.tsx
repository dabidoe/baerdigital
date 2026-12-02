import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const email = 'contact@baerdigitalstudios.com';

export default function ContactSection() {
  const [draft, setDraft] = useState('');

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const service = fields.get('service');
    const subject = encodeURIComponent('Baer Digital project inquiry');
    const details = [
      `Name: ${fields.get('name')}`,
      `Email: ${fields.get('email')}`,
      ...(service ? [`Service: ${service}`] : []),
      '',
      fields.get('message'),
    ];
    const body = encodeURIComponent(details.join('\r\n'));
    const address = `mailto:${email}?subject=${subject}&body=${body}`;
    setDraft(address);
    window.open(address, '_self');
  }

  return (
    <section id="contact" className="lean-contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="cinema-section-inner lean-contact-grid">
        <div>
          <h2 id="contact-title">Start a project.</h2>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <form className="lean-inquiry" onSubmit={openDraft} onChange={() => { if (draft) setDraft(''); }}>
          <div className="lean-field-row">
            <div>
              <Label htmlFor="contact-name">Name</Label>
              <Input id="contact-name" name="name" autoComplete="name" required />
            </div>
            <div>
              <Label htmlFor="contact-email">Email</Label>
              <Input id="contact-email" name="email" type="email" autoComplete="email" required />
            </div>
          </div>
          <div>
            <Label htmlFor="contact-service">Service <span>(optional)</span></Label>
            <Select name="service">
              <SelectTrigger id="contact-service"><SelectValue placeholder="Choose a service" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Advertising">Advertising</SelectItem>
                <SelectItem value="Web Design & Development">Web Design &amp; Development</SelectItem>
                <SelectItem value="Video Production">Video Production</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="contact-message">Project details</Label>
            <Textarea id="contact-message" name="message" rows={4} required />
          </div>
          <Button className="cinema-primary" type="submit">Open email draft</Button>
          {draft && <p className="contact-draft-note" role="status">
            Send the draft from your email app. <a href={draft}>Open the draft again</a>
          </p>}
        </form>
      </div>
    </section>
  );
}
