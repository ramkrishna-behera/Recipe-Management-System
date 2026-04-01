import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="w-full border-b bg-white px-6 py-4 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-xl font-bold">
                🍽️ RecipeApp
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-6">
                <Link to="/" className="text-gray-700 hover:text-black">
                    Home
                </Link>
                <Link to="/about" className="text-gray-700 hover:text-black">
                    About
                </Link>
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
                <Link to="/login">
                    <Button variant="outline">Login</Button>
                </Link>
                <Link to="/signup">
                    <Button>Sign Up</Button>
                </Link>
            </div>

            {/* Mobile Menu */}
            <div className="md:hidden">
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </SheetTrigger>

                    <SheetContent side="right" className="p-6">
                        <div className="flex flex-col gap-4">
                            <Link to="/" className="text-lg">
                                Home
                            </Link>
                            <Link to="/about" className="text-lg">
                                About
                            </Link>

                            <div className="mt-4 flex flex-col gap-2">
                                <Link to="/login">
                                    <Button
                                        variant="outline"
                                        className="w-full"
                                    >
                                        Login
                                    </Button>
                                </Link>
                                <Link to="/signup">
                                    <Button className="w-full">Sign Up</Button>
                                </Link>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </nav>
    );
};

export default Navbar;
