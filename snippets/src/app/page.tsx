import Link from "next/link";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

// this is time base catching 
// export const dynamic = "force-dynamic"; // diabling the catching - dynamic route when i want to fresh everytime data 
// export const revalidate = 0;
export default async function Home() {

  const snippets = await prisma.snippet.findMany();

  return (
    <div>
      <h1 className="text-2xl font-bold">Home</h1>
      <div className="flex items-center justify-between p-2">
        <h1>Snippets: <span className="text-gray-500">{snippets.length}</span></h1>
        <Link href={"/snippet/new"}>
          <Button>New</Button>
        </Link>
      </div>
      <div>
        {snippets.map((snippet) => (
          <div key={snippet.id} className="flex items-center justify-between bg-gray-200 p-2 rounded-md my-2">
            <h1>{snippet?.title}</h1>
            <Link href={`/snippet/${snippet.id}`}>
              <Button>View</Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
