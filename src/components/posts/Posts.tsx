import { Button } from "../ui/button";
import PostCard from "./PostCard";
import { api } from "../../lib/api";
import { useEffect, useState } from "react";

interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostsProps {
  title: string;
  buttonLabel: string;
  maxPosts?: number;
  postButtonLabel?: string;
}

const Posts = ({ title, buttonLabel, maxPosts = 2 }: PostsProps) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await api.get<Post[]>("/posts");
        console.log(data);
        setPosts(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Ocurrio un error desconocido al cargar las publicaciones");
        }
        console.log("Error al obtener publicaciones:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (isLoading) {
    return (
      <section className="bg-green-50 py-20 text-center">
        <p className="text-xl font-semibold text-teal-700 ">
          cargando publicaciones...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-green-50 py-20 text-center">
        <p className="text-xl font-semibold text-red-700 ">Error:{error}</p>
      </section>
    );
  }

  return (
    <section className="bg-green-50 py-20">
      {/* Título y botón */}
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto px-6 mb-10">
        <h2 className="text-2xl font-bold text-center md:text-left mb-4 md:mb-0">
          {title}
        </h2>
        <Button
          variant="ghost"
          className="text-lg text-teal-600 hover:text-teal-800 hover:bg-green-50 transition-transform duration-300 ease-in-out hover:scale-[1.02] hidden md:block"
        >
          {buttonLabel}
        </Button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-6xl mx-auto px-6">
        {posts.length === 0 ? (
          <p className="">No hay publicaciones para mostrar</p>
        ) : (
          posts
            .slice(0, maxPosts)
            .map((post) => (
              <PostCard id={post.id} title={post.title} body={post.body} />
            ))
        )}
      </div>

      {/* Botón inferior */}
      <div className="flex justify-center mx-auto px-6 mt-10">
        <Button
          variant="ghost"
          className="text-lg text-teal-600 hover:text-teal-800 hover:bg-green-50 transition-transform duration-300 ease-in-out hover:scale-[1.02] md:hidden block"
        >
          {buttonLabel}
        </Button>
      </div>
    </section>
  );
};

export default Posts;
