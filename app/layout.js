import './globals.css';

export const metadata = {
  title: 'Pure Audio Clarity',
  description: 'Immersive high-fidelity audio experience crafted for discerning listeners.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
