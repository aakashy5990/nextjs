export default async function lecture({params}:{params:Promise<{slug:string[]}>}){

  const {slug} = await params

  console.log(slug);

  if(slug?.length === 1){
    return <h1>Lecture 1</h1>
  }

  if(slug?.length === 2){
    return <h1>Lecture 2</h1>
  }

  return(
    <>
      <h1>Lecture</h1>
    </>
  )
}