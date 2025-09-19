import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { useState } from "react";

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  content: string;
  category: string;
}
interface PortfolioProps {
  sectionTitle: string;
  projects: Project[];
}

const Portfolio = ({ sectionTitle, projects }: PortfolioProps) => {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const categories = ["Todos", ...new Set(projects.map((p) => p.category))];
  const filteredProjects =
    activeFilter === "Todos"
      ? projects
      : projects.filter((project) => project.category === activeFilter);
  const [visibleCount, setVisibleCount] = useState(3);
  return (
    <section className="bg-secondary py-20">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto px-6 mb-10">
        <h2 className="text-2xl font-bold text-center md:text-left mb-4 md:mb-0">
          {sectionTitle}
        </h2>
        <div className="flex flex-wrap justify-center items-center">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => {
                setActiveFilter(category);
                setVisibleCount(3);
              }}
              variant={activeFilter === category ? "default" : "outline"}
              className="mx-1 my-1"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Grid de proyectos */}
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        {filteredProjects.slice(0, visibleCount).map((project) => (
          <div
            key={project.id}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 items-center"
          >
            {/* Imagen */}
            <div className="col-span-1 flex justify-center">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="w-[75%] max-w-xs rounded-sm shadow-md object-contain"
              />
            </div>

            {/* Card */}
            <div className="md:col-span-2">
              <Card className="rounded-sm shadow-md transition-transform duration-300 ease-in-out hover:shadow-xl hover:scale-[1.02]">
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-base text-muted-foreground">
                    {project.content}
                  </p>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button>Ver Completo</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        ))}
        <div className="flex justify-center mx-auto px-6 mt-10">
          {filteredProjects.length > 3 && (
            <Button
              variant="outline"
              className="text-lg transition-transform duration-300 ease-in-out hover:scale-[1.02]"
              onClick={() => {
                if (visibleCount < filteredProjects.length) {
                  setVisibleCount(visibleCount + 3);
                } else {
                  setVisibleCount(3);
                }
              }}
            >
              {visibleCount < filteredProjects.length
                ? "Ver mas proyectos"
                : "Mostrar menos"}
            </Button>
          )}
        </div>
      </div>

      {/* Botón inferior (mobile) */}
    </section>
  );
};

export default Portfolio;
