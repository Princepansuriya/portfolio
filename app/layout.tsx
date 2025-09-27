import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Prince Pansuriya - AWS Certified Solutions Architect | Cloud Engineer',
  description: 'Prince Pansuriya - M.Tech student in Cloud Computing, AWS Certified Solutions Architect – Associate, passionate about building secure, scalable, and future-ready cloud-native solutions.',
  keywords: 'Prince Pansuriya, AWS, Cloud Computing, DevSecOps, Kubernetes, Terraform, Solutions Architect, GCP, Chennai',
  authors: [{ name: 'Prince Pansuriya' }],
  openGraph: {
    title: 'Prince Pansuriya - AWS Certified Solutions Architect',
    description: 'M.Tech student in Cloud Computing, AWS Certified Solutions Architect – Associate, passionate about building secure, scalable, and future-ready cloud-native solutions.',
    url: 'https://prince-pansuriya-portfolio.vercel.app',
    siteName: 'Prince Pansuriya Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prince Pansuriya - AWS Certified Solutions Architect',
    description: 'M.Tech student in Cloud Computing, AWS Certified Solutions Architect – Associate, passionate about building secure, scalable, and future-ready cloud-native solutions.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}