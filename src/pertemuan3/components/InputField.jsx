export default function InputField({ label, type, placeholder }) {
  return (
    <div className="mb-3">
      <label className="block text-gray-900 font-medium mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full p-2 border border-gray-900 rounded"
      />
    </div>
  );
}
