export const metadata = {
  title: "Mirror Cube",
  description: "A 3D mirror cube rendered with R3F",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}

