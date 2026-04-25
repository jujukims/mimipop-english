import './globals.css';
 
export const metadata = {
  title: 'Mimipop - Premium Korean Traditional Snacks',
  description: 'Made with 17 selected pure grains. Sugar-free, No preservatives, No artificial dyes.',
};
 
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}