import Logo from "@/assets/Logo";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="max-w-7xl mx-auto h-16 flex items-center gap-3 px-5 border border-solid border-red-100">
      <div className="flex items-center">
        <Logo /> <span className="font-bold ml-2">Task</span>Master
      </div>
      <Link to={"/"}>Task </Link>
      <Link to={"user"}>User </Link>
    </nav>
  );
};

export default Navbar;
