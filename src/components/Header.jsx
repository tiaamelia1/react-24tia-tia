import { FaBell, FaSearch } from "react-icons/fa";
import { FcAreaChart } from "react-icons/fc";
import { SlSettings } from "react-icons/sl";

export default function Header() {
    return (
        <div className="flex justify-between items-center px-8 py-4 bg-white">
            {/* Search Bar */}
            <div className="relative w-full max-w-md">
                <input
                    className="bg-gray-50 border-none p-3 pl-4 pr-12 w-full rounded-xl outline-none text-sm focus:ring-1 focus:ring-hijau transition-all"
                    type="text"
                    placeholder="Search Here..."
                />
                <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>

            {/* Icons & Profile */}
            <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 mr-4 border-r pr-4 border-gray-100">
                    <div className="relative p-3 bg-blue-50 rounded-full text-blue-500 cursor-pointer">
                        <FaBell size={18} />
                        <span className="absolute top-1 right-1 bg-blue-500 text-white border-2 border-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">50</span>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-full cursor-pointer"><FcAreaChart size={18} /></div>
                    <div className="p-3 bg-red-50 rounded-full text-red-400 cursor-pointer"><SlSettings size={18} /></div>
                </div>

                <div className="flex items-center space-x-3">
                    <div className="text-right hidden sm:block">
                        <p className="text-xs text-gray-400 leading-none">Hello,</p>
                        <p className="text-sm font-bold text-gray-800 whitespace-nowrap">Nadin</p>
                    </div>
                    <img
                        src="https://static.vecteezy.com/system/resources/previews/019/896/012/non_2x/female-user-avatar-icon-in-flat-design-style-person-signs-illustration-png.png"
                        className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                    />
                </div>
            </div>
        </div>
    );
}