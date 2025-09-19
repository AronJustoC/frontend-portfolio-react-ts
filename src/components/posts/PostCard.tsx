import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";

interface Post {
  id: number;
  title: string;
  body: string;
}

const PostCard = ({ id, title, body }: Post) => {
  return (
    <Card className="rounded-sm shadow-md transition-transform duration-300 ease-in-out hover:shadow-xl hover:scale-[1.02]">
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          {id}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-base text-muted-foreground">{body}</p>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button>Ir al post</Button>
      </CardFooter>
    </Card>
  );
};

export default PostCard;
