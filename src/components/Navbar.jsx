import { useSelector } from "react-redux";
import { useLogout } from "../hooks/useLogout";

const Navbar = () => {
  const { isPending, logout } = useLogout();
  const { user } = useSelector((store) => store.user);

  return (
    <div className="navbar bg-base-100 flex items-center justify-between shadow-md px-6 py-3">
      <div className="flex items-center text-yellow-300 gap-4">
        {user?.photoURL && (
          <img
            src={user.photoURL}
            alt={user.displayName || "User"}
            width={50}
            height={50}
            className="rounded-full border border-gray-300"
          />
        )}
        <span className="font-semibold text-lg">
          {user?.displayName ? `Welcome, ${user.displayName}` : "Welcome"}
        </span>
      </div>

      {user && (
        <div>
          {isPending ? (
            <button className="btn btn-ghost btn-disabled" disabled>
              Logging out...
            </button>
          ) : (
            <button onClick={logout} className="btn btn-ghost text-yellow-300 hover:text-yellow-800">
              Logout
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;
