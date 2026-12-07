import React from 'react'

const Sidebar = () => {
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  return (
    <aside className="hidden w-10 shrink-0 sm:block">
            <div className="sticky top-8 flex flex-col items-center gap-1 rounded-full bg-white py-3 shadow-sm">
              {alphabet.map((letter, index) => (
                <span
                  key={letter}
                  className={`flex h-4 w-5 items-center justify-center text-[10px] font-medium ${
                    index === 0
                      ? "rounded-full bg-blue-800 text-white"
                      : "text-slate-500"
                  }`}
                >
                  {letter}
                </span>
              ))}
              <span className="text-[10px] text-slate-400">#</span>
            </div>
          </aside>
  )
}

export default Sidebar
