import { useState } from "react";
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

    const [query, setQuery] = useState("");

    const isLoggedIn = !!localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    // 🔍 Handle search submit
    const handleSearch = (e) => {
        e.preventDefault();

        if (!query.trim()) return;

        navigate(`/recipes?q=${query}`);
        setQuery(""); // optional reset
    };

    return (
        <nav className="w-full border-b bg-white px-6 py-4 flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="text-xl font-bold whitespace-nowrap">
                🍽️ Recipe-App
            </Link>

            {/* 🔍 Search Bar (center) */}
            <form
                onSubmit={handleSearch}
                className="flex flex-1 max-w-xl gap-2"
            >
                <input
                    type="text"
                    placeholder="Search recipes..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="border p-2 rounded w-full"
                />
                <Button type="submit">Search</Button>
            </form>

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
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="capitalize">
                                {user?.name || "Profile"} ⌄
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
