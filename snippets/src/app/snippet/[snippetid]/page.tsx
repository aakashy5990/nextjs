import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { deleteSnippet } from '@/actions/index'
import { notFound } from "next/navigation";
// const snippetDetailsPage = async ({params}:{params:Promise<{snippetid:string}>}) => {
  
// ORRRRRRRRRRRRRRRRR 

type snippetDetailsPage = {
  params: Promise<{snippetid:string}>
}

const snippetDetailsPage : React.FC<snippetDetailsPage> = async ({params}) => {

  const id = parseInt((await params).snippetid);

  await new Promise((r) => setTimeout(r,2000));

  const snippet = await prisma.snippet.findUnique({
    where:{
      id,
    },
  });

  if(!snippet) notFound();

  const deleteSnippetAction = deleteSnippet.bind(null, snippet.id);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-xl">{snippet?.title}</h1>
        <div className="flex items-center gap-2">
          <Link href={`/snippet/${snippet.id}/edit`}><Button className="cursor-pointer">Edit</Button></Link>
          <form action={deleteSnippetAction}>
            <Button className="cursor-pointer" variant={'destructive'} type="submit">Delete</Button>
          </form>
        </div>
      </div>
      <pre className="p-3 bg-gray-200 rounded border-gray-200">
        <code>{snippet?.code}</code>
      </pre>
    </div>
  )
}

export default snippetDetailsPage

// this could make dynamic route to static -- caching
export const generateStaticParams = async () => {
  const snippet = await prisma.snippet.findMany();
  
  return snippet.map((snippet) => {
    return {id:snippet.id.toString()}
  })
}