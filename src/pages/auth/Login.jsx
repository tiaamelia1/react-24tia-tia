import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BsFillExclamationDiamondFill } from "react-icons/bs";
import { ImSpinner2 } from "react-icons/im";
import { FaUserLarge } from "react-icons/fa6";
import { RiLockPasswordFill } from "react-icons/ri";
// Sekalian buat password kalau mau
export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); // Pastikan state awal string kosong
  const [dataForm, setDataForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setDataForm({
      ...dataForm,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Mencegah reload halaman
    setLoading(true);
    setError(""); // Reset error setiap kali klik login

    axios
      .post("https://dummyjson.com/user/login", {
        username: dataForm.email, // API DummyJSON pakai field 'username'
        password: dataForm.password,
      })
      .then((response) => {
        // Simpan token ke localStorage (opsional, tapi disarankan)
        localStorage.setItem("token", response.data.token);

        // Redirect ke dashboard
        navigate("/");
      })
      .catch((err) => {
        // Ambil pesan error dari API
        if (err.response) {
          setError(err.response.data.message || "Username atau Password salah");
        } else {
          setError("Gagal terhubung ke server");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const errorInfo = error ? (
    <div className="bg-red-200 mb-5 p-5 text-sm font-light text-gray-600 rounded flex items-center">
      <BsFillExclamationDiamondFill className="text-red-600 me-2 text-lg" />
      {error}
    </div>
  ) : null;

  const loadingInfo = loading ? (
    <div className="bg-gray-200 mb-5 p-5 text-sm rounded flex items-center">
      <ImSpinner2 className="me-2 animate-spin" />
      Mohon Tunggu...
    </div>
  ) : null;

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
        Welcome Back 👋
      </h2>

      {errorInfo}
      {loadingInfo}

      {/* PENTING: Tambahkan onSubmit={handleSubmit} di sini */}
      <form onSubmit={handleSubmit}>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address
        </label>
        {/* Bungkus dengan div relative */}
        <div className="relative">
          {/* Taruh ikon di sini */}
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaUserLarge className="text-gray-400" />
          </div>

          <input
            type="text"
            name="email"
            autoComplete="off"
            onChange={handleChange}
            // Tambahkan pl-10 agar teks tidak menabrak ikon
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg 
            shadow-sm focus:ring-green-500 focus:border-green-500 placeholder-gray-400"
            placeholder="you@example.com"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            autoComplete="new-password"
            className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400"
            placeholder="********"
            name="password"
            onChange={handleChange}
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading} // Tombol mati saat loading agar tidak double klik
          className={`w-full text-white font-semibold py-2 px-4 rounded-lg transition duration-300 ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {loading ? "Processing..." : "Login"}
        </button>
      </form>
    </div>
  );
}
