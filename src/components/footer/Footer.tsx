import { heroData } from "@/data/heroData";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary py-15 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 flex flex-col  items-center justify-center gap-4">
        {/* Texto */}
        <p className="text-sm text-muted-foreground text-center md:text-left">
          © {year} Hecho con ❤️ por Aron Justo.
        </p>

        {/* Íconos sociales */}
        <div className="flex space-x-4 justify-center md:justify-end">
          {heroData.socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-2xl transition-colors ${link.color}`}
              aria-label={`Ir a ${link.href}`}
            >
              <i className={link.iconClass}></i>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
