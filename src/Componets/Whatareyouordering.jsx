import React from 'react'
import banner from "../assets/banner.jpeg"
import eggless from "../assets/eggless.png"
import zero from "../assets/zero.png"
import freshmade from "../assets/freshmade.png"
const Whatareyouordering = () => {
  return (
  <>
  <section
  style={{
    backgroundImage: `url(${banner})`,
    backgroundSize: "cover",
    backgroundPosition: "top center",
    backgroundRepeat: "no-repeat",
  }}
  className="h-screen w-full flex items-center px-6 md:px-20"
>
  <div className="max-w-xl text-center mt-24">
    
    {/* Tag */}
    <div className="inline-flex items-center gap-2 border border-red-300   rounded-full px-5 py-2  backdrop-blur-sm mb-6">
      <span className="text-sm font-medium text-[#5b3b2c]">
        Sweet Treats, Delivered Fresh
      </span>
      <span className="text-red-500">❤</span>
    </div>

    {/* Heading */}
    <h1 className="text-[#3b2416] text-5xl text-center md:text-[64px] leading-tight font-black mb-6 font-heading">
      So... What Are You <br />
      Ordering Today?
    </h1>

    {/* Description */}
    <p className="text-[#5d5147] text-base md:text-lg leading-8 mb-8 max-w-lg text-center">
      Craving something sweet? From melt-in-your-mouh donuts and
      rich cream-filled desserts to freshly baked cookies — we
      deliver happiness right to your door.
    </p>

    {/* Features */}
   <div className="flex flex-wrap gap-4 bg-[#FAEBDF] backdrop-blur-md rounded-xl p-5 w-fit">
  
  <div className="flex items-center gap-2">
    <img src={freshmade} alt="" className="w-8 h-8 object-contain" />
    <span className="text-sm font-medium text-[#4a3428]">
      Freshly Made
    </span>
  </div>

  <div className="flex items-center gap-2">
    <img src={eggless} alt="" className="w-8 h-8 object-contain" />
    <span className="text-sm font-medium text-[#4a3428]">
      100% Eggless
    </span>
  </div>

  <div className="flex items-center gap-2">
    <img src={zero} alt="" className="w-8 h-8 object-contain" />
    <span className="text-sm font-medium text-[#4a3428]">
      Premium Quality
    </span>
  </div>

</div>
  </div>
</section>
  </>
  )
}

export default Whatareyouordering