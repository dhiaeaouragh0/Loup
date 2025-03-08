import { Link } from "react-router-dom";

export default function Button({ children, to, onClick, className = "" }) {
  if (to) {
    return (
      <Link to={to} className={`px-6 py-3 text-lg sm:text-xl font-bold bg-red-700 hover:bg-red-900 rounded-2xl shadow-lg transition-all ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`px-6 py-3 text-lg sm:text-xl font-bold bg-red-700 hover:bg-red-900 rounded-2xl shadow-lg transition-all ${className}`}>
      {children}
    </button>
  );
}
