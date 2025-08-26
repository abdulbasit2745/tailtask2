import React from 'react'
import Link from 'next/link'
const page = () => {
  return (
    
    <div>
      
        {/* Header / Navbar */}
      <nav className="bg-slate-800 text-white px-160 py-4 flex gap-6">
      <Link href="/">Home</Link>
      <Link href="/">About</Link>
      <Link href="/">Contact</Link>
    
    </nav>
    <div>
      <figure className="md:flex-row bg-gray-500 rounded-xl p-8 md:p-20 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-100 md:h-100 md:rounded-full rounded-full mx-auto" src="/ai.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium text-white">
        “Agentic AI represents the next generation of artificial intelligence,
         designed to act with autonomy, adaptability, and intelligence. It enables systems to make decisions, 
         learn from environments, and execute tasks without constant human input.
          This technology is shaping the future of industries by combining automation with true problem-solving abilities..”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-black dark:text-sky-400">
        Abdul Basit
      </div>
      <div className="text-white dark:text-slate-500">
        Staff Engineer, Shahbaz
      </div>
    </figcaption>
  </div>
</figure>

<div>
  <figure className="md:flex-row bg-red-500 rounded-xl p-8 md:p-30 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-100 md:h-auto md:rounded-full rounded-full mx-auto" src="/ai2.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium text-white">
        “We design intelligent AI solutions tailored to your business needs.
         From custom GPT models to agentic AI systems, we empower organizations to automate processes,
         improve efficiency, and deliver smarter customer experiences..”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-black dark:text-sky-400">
        shahbaz khan
      </div>
      <div className="text-red-100 dark:text-slate-500">
        Staff Engineer, umar
      </div>
    </figcaption>
  </div>
</figure>


<div>
  <figure className="md:flex-row bg-green-500 rounded-xl p-8 md:p-20 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-100 md:h-100 md:rounded-none rounded-full mx-auto" src="/ai3.jpg" alt="" width="" height=""/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium text-white">
        “the future of intelligent automation. We specialize in building AI agents, 
        advanced chatbots, and custom GPT-powered tools that help businesses stay ahead in a
         fast-changing digital world..”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-900 dark:text-sky-400">
        Zain Ashraf
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, Umair Aslam
      </div>
    </figcaption>
  </div>
</figure>

</div>
</div>
</div>
</div>
  )
}

export default page
