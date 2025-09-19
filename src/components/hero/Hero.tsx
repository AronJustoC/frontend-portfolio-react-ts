import heroImage from "../../assets/images/me.png";
import { Button } from "../ui/button";

interface HeroProps {
  greeting: string;
  name: string;
  title: string;
  description: string;
  socialLinks: {
    href: string;
    iconClass: string;
    color: string;
  }[];
  buttons: {
    label: string;
    variant: string;
  }[];
}
const Hero = ({
  greeting,
  name,
  title,
  description,
  socialLinks,
  buttons,
}: HeroProps) => {
  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-10">
        {/* Columna de texto */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left pr-0 md:pl-20">
          <p className="text-3xl sm:text-4xl font-semibold mb-2">{greeting}</p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
            Soy <span className="text-primary">{name}</span>
            <br />
            {title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
            {description}
          </p>

          {/* Íconos sociales */}
          <div className="flex gap-6 text-2xl mt-10">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i
                  className={`${link.iconClass} ${link.color} text-4xl transition-transform duration-300 ease-in-out transform hover:scale-105`}
                ></i>
              </a>
            ))}
          </div>

          {/* Botones */}
          <div className="flex flex-wrap gap-4 mt-10">
            {buttons.map((btn, index) => (
              <Button
                key={index}
                variant={btn.variant as "default" | "outline"}
              >
                {btn.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Imagen */}
        <div className="flex justify-center">
          <img
            src={heroImage}
            alt="Foto de Aron Justo"
            className="rounded-full w-60 h-60 md:w-80 md:h-80 object-cover border-4 border-gray-300 shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
