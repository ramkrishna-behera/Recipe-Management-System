import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
    const navigate = useNavigate();

    const isLoggedIn = !!localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };
    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <nav className="w-full border-b bg-white px-6 py-4 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-xl font-bold">
                🍽️ Recipe-App
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-6">
                <Link to="/" className="text-gray-700 hover:text-black">
                    Home
                </Link>
                <Link to="/about" className="text-gray-700 hover:text-black">
                    About
                </Link>
            </div>

            {/* Auth Section */}
            <div className="relative">
                {isLoggedIn ? (
                    <>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">
                                    {user?.name || "Profile"}
                                </Button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end">
                                <DropdownMenuItem asChild>
                                    <Link to="/profile">Profile</Link>
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={handleLogout}>
                                    Logout
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </>
                ) : (
                    <div className="flex gap-3">
                        <Link to="/login">
                            <Button variant="outline">Login</Button>
                        </Link>
                        <Link to="/signup">
                            <Button>Sign Up</Button>
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
