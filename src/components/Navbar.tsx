import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className="flex flex-col gap-6">
      <Link href="/"className="text-pink-500">home</Link>
      <Link href="/about"className="text-green-400">about</Link>
      <Link href="/contact"className="text-blue-400">contact</Link>
    </div>
  )
}

export default Navbar
