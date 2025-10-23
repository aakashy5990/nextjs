import notfound from "@/app/not-found"
import {redirect} from "next/navigation"

 async function page({params}:{params:Promise<{productid:string,reviewsid:string}>}) {
  const { productid, reviewsid } = await params

  if(reviewsid > '50'){
    // notfound();
    redirect('/');
  }
  return (
    <div>This is the review : {productid} and {reviewsid}</div>
  )
}

export default page