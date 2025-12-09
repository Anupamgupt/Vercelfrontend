function Card({title, value}) {
  return (
    <div className="bg-white border border-gray-200 p-5 flex-1 rounded-md">
      <p>{title}</p>
      <p className="font-bold text-xl">{value}</p>
    </div>
  )
}

export default Card
