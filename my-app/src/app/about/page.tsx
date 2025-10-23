import { Metadata } from "next"

// This is static metadata
export const metadata:Metadata = {
  title:'About',
  description:'About description'
}

const page = () => {
  return (
    <div>This is About</div>
  )
}

export default page