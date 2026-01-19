import Link from "next/link";

export default function LoginPage() {
    return (
        <div className="w-full h-dvh flex justify-center items-center bg-gray-50">
            <div className="bg-white w-full max-w-md p-8 rounded-lg shadow-md">
                <h1 className="font-bold text-2xl text-center mb-6">
                    Login
                </h1>
                
                <input 
                    type="text" 
                    placeholder="Username"
                    className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                
                <input 
                    type="password" 
                    placeholder="Password"
                    className="w-full p-3 border border-gray-300 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                
                <button className="w-full p-3 bg-blue-500 text-white font-bold rounded-md hover:bg-blue-600 transition-colors">
                    <Link href="/dashboard">Login</Link>
                </button>
                
                <div className="flex justify-center items-center gap-1 mt-4 text-sm">
                    <span className="text-gray-600">Don't have an account yet?</span>
                    <Link href="/register" className="text-blue-500 hover:underline font-medium">
                        Register
                    </Link>
                </div>
            </div>
        </div>
    );
}