import { FaShoppingCart, FaTruck, FaBan, FaDollarSign } from "react-icons/fa";
import PageHeader from "../components/PageHeader";

export default function Dashboard() {
    const cardStyle = "flex items-center p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300";
    
    const iconBase = "text-xl text-white rounded-xl p-3 mr-4 flex items-center justify-center";

    return (
        <div className="bg-gray-50 min-h-full">
            <PageHeader /> 

            <div className="px-6 lg:px-8 pb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Total Orders */}
                <div className={cardStyle}>
                    <div className={`${iconBase} bg-emerald-500`}>
                        <FaShoppingCart />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800">75</h3>
                        <p className="text-sm text-gray-500">Total Orders</p>
                    </div>
                </div>

                {/* Total Delivered */}
                <div className={cardStyle}>
                    <div className={`${iconBase} bg-blue-500`}>
                        <FaTruck />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800">175</h3>
                        <p className="text-sm text-gray-500">Total Delivered</p>
                    </div>
                </div>

                {/* Total Canceled */}
                <div className={cardStyle}>
                    <div className={`${iconBase} bg-red-500`}>
                        <FaBan />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800">40</h3>
                        <p className="text-sm text-gray-500">Total Canceled</p>
                    </div>
                </div>

                {/* Total Revenue */}
                <div className={cardStyle}>
                    <div className={`${iconBase} bg-amber-500`}>
                        <FaDollarSign />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800">Rp.128</h3>
                        <p className="text-sm text-gray-500">Total Revenue</p>
                    </div>
                </div>
                
            </div>
        </div>
    );
}