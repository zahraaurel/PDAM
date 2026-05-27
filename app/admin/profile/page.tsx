import { getCookie } from "@/helper/cookies"
import { promises } from "dns"
import { getModifiedCookieValues } from "next/dist/server/web/spec-extension/adapters/request-cookies"

export interface AdminProfile {
    success: boolean
    message: string
    data: Admin
}

export interface Admin {
    id: number
    user_id: number
    name: string
    phone: string
    owner_token: string
    createdAt: string
    updatedAt: string
    user: User
}

export interface User {
    id: number
    username: string
    password: string
    role: string
    owner_token: string
    createdAt: string
    updatedAt: string
}
//untuk mendapat data profile admin dari bckend
async function getAdminProfile(): Promise<Admin | null> {  //promise fungsi puny 2 kemungkinan bs berhasil bs gagal, jika sukses mendpt data admin jd gagal return null
    try {
        const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admins/me`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                "Authorization": `Bearer ${await getCookie("token")}`
            }
        });
        if (!response.ok) return null;
        const data: AdminProfile = await response.json();
        return data.data;

        //ambil data rsponse nya 
        const responseData: AdminProfile = await response.json();
        if (!response.ok) {
            console.log(responseData?.message)
            return null
        }

        return responseData.data

    } catch (error) {
        console.log(error) //jika fungsi gagal maka null atau dta kosong
        return null
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/admin/profile`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
            "Authorization": `Bearer ${await getCookie("token")}`
        }
    });

    if (!response.ok) return null;

    const data: AdminProfile = await response.json();
    return data.data;
}

export default async function AdminProfilePage() {
    const adminData = await getAdminProfile();
    if (!adminData === null) {
        return (  //return jika admin data null
            <div className="w-full p-5">
                Sorry admin data does not exist.
            </div>

        )
    }
    return (  //jika tidak null
       
            <div className="w-full  h-dvh p-5 bg-sky-50 rounded">
                 <div className="w-3/4 bg-white p-10 rounded-2xl shadow-lg max:w-1/2 lg:w-1/3">
                <h1 className="font-bold text-sky-500 text-xl">
                    Admin Profile Page
                </h1>
                <table>
                    <tbody>
                        <tr>
                            <td className="p-2">Name</td>
                            <td className="p-2">{adminData?.name}</td>
                        </tr>

                         <tr>
                            <td className="p-2">Username</td>
                            <td className="p-2">{adminData?.user.username}</td>
                        </tr>

                         <tr>
                            <td className="p-2">Phone</td>
                            <td className="p-2">{adminData?.phone}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}