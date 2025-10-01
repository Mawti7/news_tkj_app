import React, { useState } from 'react'
import { AiOutlineYoutube, AiOutlineFacebook } from 'react-icons/ai'
import { CiTwitter, CiLinkedin } from 'react-icons/ci'

const Footer = () => {
  const [email, setEmail] = useState('')

  const handleSubscribe = () => {
    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address.')
      return
    }
    alert(`Subscribed with: ${email}`)
    setEmail('')
  }

  return (
    <div className="w-full bg-black text-white pt-8">
      {/* Garis Pembatas */}
      <hr className="border-t border-gray-700 mb-6" />

      {/* Bagian Newsletter */}
      <div className="max-w-screen-lg mx-auto px-4 mb-10">
        <h1 className="text-2xl sm:text-3xl mb-4">
          Subscribe to our <span className="text-[#fc444a]">Newsletter</span> for <span className="text-[#fc444a]">daily updates!</span>
        </h1>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="bg-black border-b border-white text-lg text-gray-400 outline-none w-full sm:w-[50%] pb-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            onClick={handleSubscribe}
            className="uppercase text-sm font-light border border-white px-4 py-2 hover:text-[#fc444a] hover:border-[#fc444a]"
          >
            Subscribe
          </button>
        </div>
      </div>

      {/* Bagian Sosial Media */}
      <div className="text-center mb-6">
        <ul className="flex justify-center gap-6 text-[#fc444a]">
          <li><a href="#"><AiOutlineFacebook size={28} /></a></li>
          <li><a href="#"><AiOutlineYoutube size={28} /></a></li>
          <li><a href="#"><CiTwitter size={28} /></a></li>
          <li><a href="#"><CiLinkedin size={28} /></a></li>
        </ul>
      </div>

      {/* Copyright */}
      <div className="text-center text-xs text-gray-500 mb-6">
        © {new Date().getFullYear()} Company. All rights reserved.
      </div>
    </div>
  )
}

export default Footer
