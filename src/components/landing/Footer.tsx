const Footer = () => (
  <footer className="border-t border-border/30 py-8">
    <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <span>© {new Date().getFullYear()} DevFlow. Все права защищены.</span>
      <div className="flex gap-6">
        <a href="#" className="hover:text-foreground transition-colors">Telegram</a>
        <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
        <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
      </div>
    </div>
  </footer>
);

export default Footer;
