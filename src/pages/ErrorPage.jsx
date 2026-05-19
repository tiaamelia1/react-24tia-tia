import { useNavigate } from "react-router-dom";

export default function ErrorPage({ code, desc, img }) {
    const navigate = useNavigate();
    
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center p-6">
            <img src={img} alt="Error Illustration" className="w-64 mb-6 opacity-80" />
            <h1 className="text-6xl font-black text-hijau mb-2">{code}</h1>
            <h2 className="text-xl font-bold text-gray-700 mb-4">{desc}</h2>
            <button 
                onClick={() => navigate("/")}
                className="bg-hijau text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-green-600 transition-all"
            >
                Kembali ke Dashboard
            </button>
        </div>
    );
}