import Link from "next/link"

const page = () => {

  const productId = 4;

  return (
    <div>
      <ul className="flex flex-col gap-5 mt-5 ml-5">
        <li><Link className="bg-red-400 py-2 px-4 rounded hover:bg-red-500" href='/product/1'>Product-1</Link></li>
        <li><Link className="bg-red-400 py-2 px-4 rounded hover:bg-red-500" href='/product/2'>Product-2</Link></li>
        <li><Link className="bg-red-400 py-2 px-4 rounded hover:bg-red-500" href='/product/3'>Product-3</Link></li>
        <li><Link className="bg-red-400 py-2 px-4 rounded hover:bg-red-500" href={`/product/${productId}`}>Product-{productId}</Link></li>
      </ul>
    </div>
  )
}

export default page