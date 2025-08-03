


export const metadata = {
  title: 'NoteVerse - Student Notes Sharing',
  description: 'Empowering students to learn together',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
