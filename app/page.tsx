import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <h1 className="text-blue-500 text-center underline font-bold">Hello World</h1>
      <Button  size={"lg"} >
        Click Me!
      </Button>
    </main>
  );
}
