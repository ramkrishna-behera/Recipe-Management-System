import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";

const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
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
            const res = await loginUser(formData);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            // ✅ Store token
            localStorage.setItem("token", res.data.token);

            // ✅ Show success message
            setMessage("Login successful! Redirecting... ");

            // ✅ Delay redirect (UX improvement)
            setTimeout(() => {
                navigate("/");
            }, 1200); // ~1.2 seconds
        } catch (err) {
            setMessage(err.response?.data?.message || "Invalid credentials");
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
                <h2 className="text-xl font-bold mb-4">Login</h2>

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
                    {loading ? "Logging in..." : "Login"}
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

export default Login;
