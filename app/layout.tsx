import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free Scholarship Mentors · Profile Compass',
  description: 'Evidence-based scholarship profile development in Vietnamese and English.',
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="vi"><body>{children}</body></html>;
}
