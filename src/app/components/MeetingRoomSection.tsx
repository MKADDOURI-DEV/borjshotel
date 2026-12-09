import React from 'react';
import Link from 'next/link';
import { Presentation, ImageIcon } from 'lucide-react';
import PhotoGrid from '@/components/PhotoGrid';
import { MEETING_ROOM, waLink } from '@/lib/config';

export default function MeetingRoomSection() {
  const { photos, details } = MEETING_ROOM;
  return (
    <section id="salle-de-reunion" className="section-padding bg-secondary moroccan-pattern">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">Séminaires & événements</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Notre salle en images</h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto">
            Un espace professionnel et élégant pour vos réunions, séminaires et rencontres d&apos;affaires.
          </p>
        </div>

        {photos.length > 0 ? (
          <div className="mb-10">
            <PhotoGrid photos={photos.map((ph) => ({ src: ph.src, alt: ph.alt }))} label="Salle de réunion" />
          </div>
        ) : (
          <div className="relative aspect-[16/7] rounded-2xl border-2 border-dashed border-accent/40 bg-card flex flex-col items-center justify-center text-center p-8 mb-10">
            <ImageIcon size={32} className="text-accent mb-3" />
            <p className="font-semibold text-foreground mb-1">Photos de la salle</p>
            <p className="text-muted-foreground text-sm">Les photos seront bientôt disponibles.</p>
          </div>
        )}

        <div className="bg-card border border-border rounded-2xl p-8 max-w-3xl mx-auto text-center">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <Presentation size={22} className="text-primary" />
          </div>
          {details.length > 0 ? (
            <ul className="space-y-2 mb-6 text-muted-foreground text-sm">
              {details.map((d) => <li key={d}>• {d}</li>)}
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Capacité, équipements et configurations : notre équipe commerciale vous renseigne et prépare votre devis sur simple demande.
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={waLink("Bonjour, je souhaite des informations et un devis pour la salle de réunion du Borjs Hotel Suites & Spa.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-95 hover:-translate-y-px"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.9 9.9 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.89-9.88 9.89zM20.5 3.5A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.44-8.41z" />
              </svg>
              Réserver via WhatsApp
            </a>
            <Link href="/contact" className="btn-outline text-sm py-3 px-6">Formulaire de contact</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
