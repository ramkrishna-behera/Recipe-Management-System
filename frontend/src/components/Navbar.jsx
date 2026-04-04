import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
    const navigate = useNavigate();
    const [query, setQuery] = useState("");

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const isLoggedIn = !!token;

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        navigate(`/recipes?q=${query}`);
        setQuery("");
    };

    return (
        <nav className="w-full border-b bg-white px-6 py-2">
            <div className="grid grid-cols-3 items-center">
                {/* Left */}
                <Link to="/" className="text-lg font-semibold">
                    🍽️ Recipe-App
                </Link>

                {/* Center */}
                <form
                    onSubmit={handleSearch}
                    className="flex items-center gap-2 justify-self-center w-[380px]"
                >
                    <input
                        type="text"
                        placeholder="Search recipes..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full border rounded px-3 py-1.5 text-sm"
                    />
                    <Button type="submit" size="sm">
                        Search
                    </Button>
                </form>

                {/* Right */}
                <div className="flex items-center gap-5 justify-self-end">
                    <Link
                        to="/"
                        className="text-sm text-gray-700 hover:text-black"
                    >
                        Home
                    </Link>
                    <Link
                        to="/about"
                        className="text-sm text-gray-700 hover:text-black"
                    >
                        About
                    </Link>

                    {isLoggedIn ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="capitalize"
                                >
                                    {user?.name || "Profile"}
                                </Button>
                            </DropdownMenuTrigger>

                            {/* 🔥 FIXED DROPDOWN */}
                            <DropdownMenuContent
                                align="end"
                                className="bg-white border rounded-md shadow-md p-1 min-w-[140px]"
                            >
                                <DropdownMenuItem asChild>
                                    <Link to="/profile" className="w-full">
                                        Profile
                                    </Link>
                                </DropdownMenuItem>

                                <DropdownMenuItem onClick={handleLogout}>
                                    Logout
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <div className="flex gap-2">
                            <Link to="/login">
                                <Button variant="outline" size="sm">
                                    Login
                                </Button>
                            </Link>
                            <Link to="/signup">
                                <Button size="sm">Sign Up</Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
