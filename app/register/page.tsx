"use client";
import Link from "next/link";
import { useState } from "react";
export default function RegisterPage() {
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [phone, setPhone] = useState<string>("");

    async function handleSubmit(event: React.FormEvent) { //fungsi untuk menghandle submit form ketika tombol register di klik
        event.preventDefault();
        // Handle registration logic here
        try {
            // prepare req data
            const reqData = {
                name,
                username,
                phone,
                password
            };
            // prepare url address
            const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admins`;
            // send data to server
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "App-Key": process.env.NEXT_PUBLIC_APP_KEY || ""
                },
                body: JSON.stringify(reqData)
            });
            if (!response.ok) { //jika respon tidak ok
                throw new Error("Failed to register");
            }
            const responseData = await response.json();
            console.log("Registration successful:", responseData);
            const message = responseData.message || "Registration successful"; //emanampilkan pesan sukses dlm bentuk alert
            alert(message);
        } catch (error) {
            console.error("Error during registration:", error);
            alert("Registration failed. Please try again.");
        }
    }

    return (
        <div className="w-full h-dvh flex justify-center items-center bg-gray-50">
            <div className="bg-white w-full md:w-1/2 lg:w-1/3 p-8 rounded-lg shadow-md">
                <h1 className="font-bold text-3xl text-center mb-8">Register</h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        required
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"

                    />
                    <input
                        required
                        type="text"
                        placeholder="Create Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"

                    />
                    <input
                        required
                        type="text"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"

                    />
                    <input
                        required
                        type="password"
                        placeholder="Create Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"

                    />

                    <button type="submit" className="w-full p-3 bg-yellow-500 text-white font-bold rounded-md hover:bg-yellow-600 transition-colors">
                        Register
                    </button>
                    <Link href="/dashboard" className="w-full p-3 bg-blue-500 text-white font-bold rounded-md hover:bg-blue-600 transition-colors block text-center">
                        Login
                    </Link>
                </form>
            </div>
        </div>
    );
}