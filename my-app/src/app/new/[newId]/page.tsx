// export default async function New({ params, searchParams }: { params: Promise<{ newId: string }>,
//    searchParams:Promise<{cat:String, type:string}> }) {

//   const {newId} = (await params);
//   const {cat, type} = (await searchParams)

//   return <h2>News {newId} {cat} {type}</h2>;
// }


// use in client side 

"use client"

import { use } from "react";

export default function New({ params, searchParams }: { params: Promise<{ newId: string }>,
  searchParams:Promise<{cat:String, type:string}> }) {

 const {newId} = use(params);
 const {cat, type} = use(searchParams)

 return <h2>News {newId} {cat} {type}</h2>;
}