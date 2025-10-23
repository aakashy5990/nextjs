export default function BlogLayout({children}:{children:React.ReactNode}){
  return(
    <div>
      <div>
        This is Header
      </div>
      {children}
    </div>
  )
}