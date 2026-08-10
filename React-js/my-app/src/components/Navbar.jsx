import React from 'react'
// import logo
const Navbar = () => {
  return (
    <div className='flex justify-betwwen items-center gap-4 px-20 py-6'>
      <div >
        <img src="https://media.assettype.com/freepressjournal/2026-05-29/mkmlgbou/Virat-Kohli-8.jpg?width=1200" className='w-auto h-16 object-cover'/>
      </div>
      <div className='flex justify-center gap-8 list-one text[#2E2E2E'>
        <li className='text-base font-bold '>Menu</li>
         <li className='text-base font-bold '>Location</li>
          <li className='text-base font-bold '>About</li>
           <li className='text-base font-bold '>Contact</li>

      </div>
      <div>
        <button className='px-6 py-2 bg-[#D01C28] text-white font-semibold'>Login</button>
      </div>
    </div>
  )
}

export default Navbar
