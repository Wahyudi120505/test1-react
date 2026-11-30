import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove("authToken");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
        <h1 className="text-lg font-semibold text-gray-800">My Application</h1>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </header>
  );
};
export default Header;
