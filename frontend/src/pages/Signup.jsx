import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../api/auth";

const Signup = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const res = await signupUser(formData);
            console.log("Signup response:", res);
            // ✅ Show success message
            setMessage("Signup successful! Redirecting to login... ✅");

            // ✅ Delay redirect
            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (err) {
            setMessage(
                err.response?.data?.message || "Something went wrong ❌",
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center h-[80vh]">
            <form
                onSubmit={handleSubmit}
                className="w-[350px] p-6 border rounded shadow"
            >
                <h2 className="text-xl font-bold mb-4">Sign Up</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full mb-3 p-2 border rounded"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full mb-3 p-2 border rounded"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full mb-3 p-2 border rounded"
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-black text-white p-2 rounded"
                    disabled={loading}
                >
                    {loading ? "Signing up..." : "Sign Up"}
                </button>

                {message && (
                    <p className="mt-3 text-center text-sm text-gray-700">
                        {message}
                    </p>
                )}
            </form>
        </div>
    );
};

export default Signup;
