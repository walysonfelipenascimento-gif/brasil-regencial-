import type { Metadata } from 'next';
import './globals.css';
import 'leaflet/dist/leaflet.css';
import './atlas-google-maps.css';
import './home-editorial.css';
import './museum-redesign.css';

export const metadata: Metadata = {
  title: 'Brasil Regencial — Museu Digital Interativo',
  description: 'Atravesse a década de 1831 a 1840: explore revoltas, personagens, documentos, mapas e transformações do Brasil.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
