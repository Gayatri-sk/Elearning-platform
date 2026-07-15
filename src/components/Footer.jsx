const Footer = (props) => {
  return (
    <div className={`h-15 w-screen flex justify-center items-center border-4 rounded-2xl gap-4 ${ props.theme ? " bg-amber-50 text-black border-b-black " : " bg-gray-700 text-white border-amber-50 " }`}>
      Gayatri Ganesh Talekar talekarg@651gmail.com 
    </div>
  )
}

export default Footer