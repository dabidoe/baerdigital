import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Dialog } from './ui/dialog';

const readProject = () => /^\/work\/([a-z0-9-]+)\/?$/.exec(window.location.pathname)?.[1] ?? null;
const workPath = (slug: string) => `/work/${slug}`;

const WorkDialogContext = createContext<{
  active: string | null;
  toggle: (slug: string, open: boolean) => void;
} | null>(null);

export function WorkDialogProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(readProject);
  useEffect(() => {
    const sync = () => setActive(readProject());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  function toggle(slug: string, open: boolean) {
    if (open) {
      if (readProject() !== slug) {
        window.history.pushState({ baerWorkDialog: true }, '', workPath(slug));
      }
      setActive(slug);
    } else if (active === slug) {
      setActive(null);
      if (window.history.state?.baerWorkDialog) {
        window.history.back();
      } else {
        window.history.replaceState(null, '', '/#portfolio');
        requestAnimationFrame(() => document.getElementById('portfolio')?.scrollIntoView());
      }
    }
  }

  return <WorkDialogContext.Provider value={{ active, toggle }}>{children}</WorkDialogContext.Provider>;
}

export function WorkDialog({ slug, title, children }: { slug: string; title: string; children: ReactNode }) {
  const state = useContext(WorkDialogContext);
  const open = state?.active === slug;
  useEffect(() => {
    if (!open) return;
    const previous = document.title;
    document.title = `${title} | Baer Digital Studios`;
    return () => { document.title = previous; };
  }, [open, title]);
  return <Dialog open={open} onOpenChange={open => state?.toggle(slug, open)}>{children}</Dialog>;
}
