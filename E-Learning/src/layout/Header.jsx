import { Home, Info, Phone, Settings, User } from 'lucide-react'
import React from 'react'

const Header = () => {
  return (
    <div>
      <header className='w-full bg-white shadow-md fixed top-0 left-0 z-50'>
        <div className='max-w-7xl mx-auto px-6 py-3 flex items-center justify-between'>
          {/* Logo  */}
          <div className='flex items-center gap-2'>
            <img className='w-10 h-10' src="https://scontent.fpnh8-2.fna.fbcdn.net/v/t1.15752-9/520999739_768467705751418_8554767411962753885_n.jpg?stp=dst-jpg_s480x480_tt6&_nc_cat=100&ccb=1-7&_nc_sid=0024fc&_nc_eui2=AeHDIULXOBISj-U1y6FjwnwFAczNT6xIX4MBzM1PrEhfg3b3D_MOTCO9Dco4yTzm4bqQFcFvdjMiT1o_GGXJMzW1&_nc_ohc=Xxad8P7w5dUQ7kNvwEdwLfr&_nc_oc=AdlbsviV0cADqe3-QBDEOvYrIgnxqqdnnQR6WEiEcgSRuyITJnalhOW6q9urvf18vZ4&_nc_ad=z-m&_nc_cid=1507&_nc_zt=23&_nc_ht=scontent.fpnh8-2.fna&oh=03_Q7cD4QEOufHESHKces_cCBWXiwp8GuL3i3tpulZmV9X6Xf1ghA&oe=698C2056" alt="Etec" />
            <span className='font-bold text-xl text-blue-600'>ETEC CENTER</span>
          </div>
          {/* Menu  */}

          <nav className='hidden md:flex items-center gap-6 text-gray-700 font-medium'>
            <a href="/" className='flex items-center gap-1 text-blue-600'><Home size={18}/>Home</a>
            <a href="/" className='flex items-center gap-1 hover:text-blue-600'><User size={18}/>About</a>
            <a href="/" className='flex items-center gap-1 hover:text-blue-600'><Settings size={18}/>Services</a>
            <a href="/" className='flex items-center gap-1 hover:text-blue-600'><Phone size={18}/>Contact</a>
            <a href="/" className='flex items-center gap-1 hover:text-blue-600'><Info size={18}/>Info</a>
          </nav>

        </div>
      </header>
    </div>
  )
}

export default Header