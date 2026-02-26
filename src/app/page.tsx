"use client";
import React from "react";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-linear-to-br from-[#f5d6c6] via-[#e8bfae] to-[#ffdeda] text-black overflow-x-hidden">

      {/* 🌈 Animated Multi-color Background Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute w-125 h-125 bg-pink-300 rounded-full blur-3xl opacity-30 animate-pulse top-0 left-0"></div>
        <div className="absolute w-125 h-125 bg-blue-300 rounded-full blur-3xl opacity-30 animate-pulse bottom-0 right-0"></div>
        <div className="absolute w-100 h-100 bg-orange-200 rounded-full blur-3xl opacity-30 animate-bounce top-1/3 left-1/2"></div>
        <div className="absolute w-100 h-100 bg-purple-200 rounded-full blur-3xl opacity-20 animate-pulse bottom-1/4 left-1/3"></div>
        <div className="absolute w-75 h-75 bg-[#fff0e0] rounded-full blur-3xl opacity-25 animate-bounce top-2/3 right-1/4"></div>
      </div>

      {/* 👑 NAVBAR */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-white/30 flex justify-between items-center px-10 py-4 z-50 rounded-b-xl shadow-md">
        <h1 className="text-2xl font-bold bg-linear-to-r from-pink-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
          ALISHBA FATIMA
        </h1>
        <div className="flex gap-4">
          {["Home","About","Skills","Projects","Contact"].map((item)=>(
            <a key={item} href={`#${item}`}
              className="px-4 py-2 rounded-full border-2 border-gradient-to-r from-pink-400 to-yellow-400 hover:scale-110 transition-all duration-300 bg-linear-to-r via-pink-200 text-black font-semibold">
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* 🌟 HERO */}
      <section id="Home" className="h-screen flex flex-col justify-center items-center text-center px-6">
        <img
          src="af.jpg"
          alt="profile"
          className="w-40 h-40 rounded-full border-4 border-pink-400 shadow-lg mb-6"
        />
        <h2 className="text-5xl md:text-6xl font-extrabold bg-linear-to-r from-pink-400 via-yellow-400 to-purple-400 bg-clip-text text-transparent drop-shadow-lg">
          Luxury Web Developer & AI Creator
        </h2>
        <p className="mt-6 text-lg max-w-2xl opacity-90">
          I build premium web applications, AI agents, automation systems, GPT-based solutions, and luxury digital experiences.
        </p>
        <div className="mt-8 flex gap-6">
          <a href="#Projects" className="px-6 py-3 rounded-full bg-linear-to-r from-pink-400 via-orange-300 to-yellow-300 hover:scale-110 transition">
            View Work
          </a>
          <a href="#Contact" className="px-6 py-3 rounded-full bg-linear-to-r from-blue-300 via-purple-300 to-pink-300 hover:scale-110 transition">
            Contact Me
          </a>
        </div>
      </section>

      {/* 👩‍💻 ABOUT */}
      <section id="About" className="py-20 px-10 text-center">
        <h3 className="text-4xl font-bold mb-8 text-yellow-400">About Me</h3>
        <p className="max-w-3xl mx-auto text-lg opacity-90 leading-8">
          I am an advanced level developer expert in Next.js, Tailwind CSS, Automation Projects,
          AI Agent Development, Application Development, GPT Creation, and Company-level experiments.
          I create high-performance, modern, and luxury digital solutions.
        </p>
      </section>

      {/* 📊 SKILLS */}
      <section id="Skills" className="py-20 px-10">
        <h3 className="text-4xl font-bold text-center mb-12 text-pink-400">My Expertise</h3>
        {[
          {name:"Next.js", value:"90%"},
          {name:"Tailwind CSS", value:"95%"},
          {name:"Automation", value:"85%"},
          {name:"AI Agents", value:"88%"},
          {name:"Application Dev", value:"90%"},
          {name:"GPT Development", value:"92%"},
        ].map((skill)=>(
          <div key={skill.name} className="mb-6 max-w-3xl mx-auto">
            <div className="flex justify-between mb-2">
              <span>{skill.name}</span>
              <span>{skill.value}</span>
            </div>
            <div className="w-full bg-gray-300 rounded-full h-4">
              <div className="h-4 rounded-full bg-linear-to-r from-pink-300 via-yellow-300 to-purple-300"
                style={{width: skill.value}}>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 🖼 PROJECTS */}
      <section id="Projects" className="py-20 px-10 text-center">
        <h3 className="text-4xl font-bold mb-12 text-orange-400">Projects</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
          ].map((img, i)=>(
            <div key={i} className="relative group overflow-hidden rounded-2xl">
              <img src={img} className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"/>
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-70"></div>
            </div>
          ))}
        </div>
      </section>

      {/* 🧪 EXPERIMENTS */}
      <section className="py-20 px-10 text-center">
        <h3 className="text-4xl font-bold mb-8 text-blue-400">Experiments & Collaborations</h3>
        <p className="max-w-3xl mx-auto opacity-80">
          Worked with companies on AI automation, GPT experimentation, application architecture testing, and intelligent agent systems.
        </p>
      </section>

      {/* 📩 CONTACT */}
      <section id="Contact" className="py-20 px-10 text-center">
        <h3 className="text-4xl font-bold mb-8 text-purple-400">Contact Me</h3>
        <form className="max-w-2xl mx-auto grid gap-4">
          <input className="p-3 rounded-lg bg-gray-100 border border-pink-300" placeholder="Name"/>
          <input className="p-3 rounded-lg bg-gray-100 border border-blue-300" placeholder="Email"/>
          <input className="p-3 rounded-lg bg-gray-100 border border-yellow-300" placeholder="Address"/>
          <input className="p-3 rounded-lg bg-gray-100 border border-orange-300" placeholder="City"/>
          <textarea className="p-3 rounded-lg bg-gray-100 border border-purple-300" placeholder="Message"/>
          <button className="py-3 rounded-full bg-linear-to-r from-red-300 via-pink-300 to-purple-300 hover:scale-110 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* 🌐 FOOTER */}
      <footer className="py-10 text-center border-t border-gray-300">
        <div className="flex justify-center gap-6 mb-4">
          <a href="#" className="text-pink-400">GitHub</a>
          <a href="#" className="text-yellow-400">Vercel</a>
          <a href="#" className="text-blue-400">LinkedIn</a>
          <a href="#" className="text-purple-400">Twitter</a>
          <a href="#" className="text-orange-400">Facebook</a>
          <a href="#" className="text-green-400">WhatsApp</a>
        </div>
        <p className="opacity-60">© 2026 ALISHBA FATIMA | Premium Portfolio</p>
      </footer>

    </div>
  );
}