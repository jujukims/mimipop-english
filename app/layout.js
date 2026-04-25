export const metadata = {
  title: 'Mimipop English',
  description: 'Made with 17 selected pure grains',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}