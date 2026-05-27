"use client";
import { storeCookie } from "@/helper/cookies";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, startTransition, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

type responseLogin = {
    success: boolean
    message: string
    token?: string
    role?: string //? artinya role is optional
}

export default function LoginPage() {

    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const router = useRouter(); //hook untuk navigasi antar halaman
    const [pending, setPending] = useState<boolean>(false);
    //startTransition digunakan untuk menandai bahwa suatu update bersifat non-blocking
    //pending digunakan untuk menandai status loading
    //jika false maka loading selesai


    async function handleLogin(e: FormEvent) {
        try {
            e.preventDefault();
            const url = `${process.env.NEXT_PUBLIC_BASE_URL}/auth`;
            const requestData = { username, password };

            const response = await fetch(url, {
                method: "POST", body: JSON.stringify(requestData), headers: {
                    "Content-Type": "application/json",
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || ""
                }
            })

            const responseData: responseLogin = await response.json();

            if (response.ok && responseData.success) {
                toast.success(
                    responseData.message,
                    { containerId: "toast-Login" }
                );

                const token = responseData.token || ""; //dibaca or
                startTransition(async function () {
                    await storeCookie("token", token); //menyimpan token di cookie
                }
                );

                const role = responseData.role || "";
                if (role === "ADMIN") {
                    setInterval(() => router.push("/admin/dashboard"), 1000); // redirect to admin dashboard etelah 1000ms atau 1 detik
                }  // set interval buat kasih jeda 1 detik sebelum redirect, biar user bisa baca toast nya dulu

                if (role === "CUSTOMER") {
                    router.push("/customer/dashboard"); // redirect to customer dashboard
                }
            } else if (!response.ok) {
                toast.error(
                    responseData.message,
                    { containerId: "toast-Login" }
                );

            } else {
                toast.warning(
                    responseData.message,
                    { containerId: "toast-Login" }
                );
            }
        } catch (error) {
            console.log(error);
            toast.error(
                "An error occurred",
                { containerId: "toast-Login" }
            );
        }
    }

    return (
        <div className="w-full h-dvh flex justify-center items-center bg-gray-50">
            <ToastContainer containerId={`toast-Login`} />
            <div className="bg-white w-full md:w-1/2 lg:w-1/3 p-8 rounded-lg shadow-md">
                <h1 className="font-bold text-3xl text-center mb-8">Login</h1>
                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <input
                        required
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                    <input
                        required
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                    <button
                        type="submit"
                        className="w-full p-3 border rounded-md text-center text-white font-bold bg-blue-500 cursor-pointer hover:bg-blue-600"
                    >
                        Login
                    </button>

                    <div className="flex justify-center mt-1  ">
                        <span className="text-gray-600">Don't have an account yet? </span>
                        <Link href="/register" className="ml-2 text-blue-500 hover:underline">
                            Register
                        </Link>
                    </div>

                </form>
            </div>
        </div>
    );
}