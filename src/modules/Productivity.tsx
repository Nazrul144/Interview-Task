import { LuMousePointerClick } from 'react-icons/lu'

const Productivity = () => {
  return (
    <div className='lg:w-3/4 mx-auto px-2 lg:px-0'>
      <h1 className='text-center text-4xl font-bold'>Start improving productivity with just 4 steps</h1>
      <p className='text-gray-600 text-center mt-6 mb-12'>Transform your tems's potential into performance. Witness the real results that our tool brings to the <br /> table, amplifying collaboration and productivity saas impactful.</p>
       {/* Cards */}
       <div className='grid lg:grid-cols-4 gap-6'>
        {cards.map((card)=>(
          <div className='w-84' key={card.id}>
            <span>{card.icon}</span>
            <h1 className='text-xl font-bold mt-2'>{card.title}</h1>
            <p>{card.description}</p>
          </div>
        ))}
       </div>
       <div className='lg:w-38 mx-auto mt-14 mb-14'>
       <button className=' bg-blue-600 text-white px-4 py-1 rounded-full'>See all process</button>
       </div>
    </div>
  )
}

export default Productivity


const cards = [
  {
    id: 1,
    icon : <LuMousePointerClick className='bg-gray-100 rounded-lg text-6xl p-2' />,
    title: "Create free account",
    description: "Elevate your efficienty and streamiline your workflow by downloading our to inovative app"
  },
  {
    id: 1,
    icon : <LuMousePointerClick className='bg-gray-100 rounded-lg text-6xl p-2'/>,
    title: "Inavative Team Members",
    description: "Elevate your efficienty and streamiline your workflow by downloading our to inovative app"
  },
  {
    id: 1,
    icon : <LuMousePointerClick className='bg-gray-100 rounded-lg text-6xl p-2'/>,
    title: "Instantly improve workflow",
    description: "Elevate your efficienty and streamiline your workflow by downloading our to inovative app"
  },
  {
    id: 1,
    icon : <LuMousePointerClick className='bg-gray-100 rounded-lg text-6xl p-2'/>,
    title: "Trac Progress",
    description: "Elevate your efficienty and streamiline your workflow by downloading our to inovative app"
  }
]
