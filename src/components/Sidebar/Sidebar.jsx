import { FileText, Menu, Settings } from 'lucide-react'
import React from 'react'

const Sidebar = () => {
  return (
    <div>
        <aside className="w-[110px] flex flex-col items-center py-10 gap-12 bg-[#04182f] border-r border-[#0a2e52] shadow-[0_0_22px_#00a8ff40]">
            <div className="p-3 rounded-xl bg-[#052238] cursor-pointer shadow-[0_0_12px_#00a8ff80]">
            <Menu className="text-[#00a8ff]" size={30} />
            </div>
            <div className="flex flex-col gap-10">
            {/* <div className="p-3 rounded-xl bg-[#052238] shadow-[0_0_15px_#00a8ff60]">
                <img src="/chatgpt.svg" className="w-9 h-9" />
            </div> */}
            <div className="p-3 rounded-xl bg-[#052238] shadow-[0_0_15px_#00a8ff60]">
                <FileText className="text-[#00a8ff]" size={28} />
            </div>
            <div className="p-3 rounded-xl bg-[#052238] shadow-[0_0_15px_#00a8ff60]">
                <Settings className="text-[#00a8ff]" size={28} />
            </div>
            </div>
        </aside>
    </div>
  )
}

export default Sidebar
