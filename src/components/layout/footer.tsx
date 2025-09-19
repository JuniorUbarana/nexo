// src/components/layout/footer.tsx
export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full border-t border-border/40">
      <div className="container mx-auto py-4 text-center text-sm text-foreground/60">
        <p>LIODS &copy; {currentYear}</p>
      </div>
    </footer>
  );
}