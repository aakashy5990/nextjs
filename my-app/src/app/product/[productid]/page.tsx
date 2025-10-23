"use client"

import { use } from "react";
import { useRouter } from "next/navigation";
import { Metadata } from "next"

type Props = {params:Promise<{productid:string}>};

// export async function generateMetadata({params}:Props):Promise<Metadata>{
//   const productId = use( params).productid

//   return{
//     title:`Product ${productId}`,
//     description:'Product Description'
//   } 
// }

export default function productdetails({params}:Props){

  const router = useRouter();

  const productId = use(params).productid

  const handleBuyNow = () =>{
    router.push(`/`)
  }

  return(
    <>
      <h1>This is product details : {productId}</h1>
      <button className="bg-blue-500 text-white p-2 rounded-md cursor-pointer" onClick={handleBuyNow} >Buy Now</button>
    </>
  )
}