"use client"

import { getCookie } from "@/helper/cookies";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast, ToastContainer } from "react-toastify";
import { ServiceType } from "../../services/page";
type Props = {
    services: ServiceType[];
}
export default function FormAddCustomers(prop: Props) {
//**state untuk menyimpan perubahan yg diminta user */
    const [username, setUsername] = useState<string>(""); //**menyimpan falue username, kalo setusername untuk mengubah nilai username */
    const [password, setPassword] = useState<string>("");
    const [customerNumber, setCustomerNumber] = useState<string>("");
    const [serviceId, setServiceId] = useState<number>(0);
    const [name, setName] = useState<string>("");
    const [phone, setPhone] = useState<string>("");
    const [address, setAddress] = useState<string>("");


    const router = useRouter()
     const [isPending, startTransition] = useTransition()

    //**save customer akn dijalankan saat user menekan tombol submit */
    async function handleSave(e: React.FormEvent) { //event adlh nama kegiatan user
        try {
            e.preventDefault(); //biar ga reload
            //**define url dan data yang akan dikirim */
            const apiUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/customers`;
            const requestData = { //handle data yg mau dikirim/ handle submit
               name, phone, address, username, password, customer_number : customerNumber, service_id: serviceId
            };
            const response = await fetch( //fetch nembak backend
                apiUrl,
                {
                    method: "POST",
                    body: JSON.stringify(requestData),
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${await getCookie(`token`) || ""}`,
                        "app-key": process.env.NEXT_PUBLIC_APP_KEY || ""
                    },
                }
            ) //**type response */
            const responseData = await response.json();
            if (!response.ok) {
                toast.warning(responseData?.message, { containerId: `toastAddCustomer` });
                return;
            }

            toast.success(responseData?.message, { containerId: `toastAddCustomer` });
            startTransition(() => {
                setTimeout(() => router.replace(`/admin/customers`), 1000);
            }) //**ui feedback */
        } catch (error) {
            console.log(error);
            toast.error(`Failed to add customer`, { containerId: `toastAddCustomer` });
        }
    }

    return (
        <form onSubmit={handleSave}> 
            <ToastContainer containerId={`toastAddCustomer`} />
            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Customer Name
                </small>
                <input type="text" id="name" value={name}
                required
                    onChange={(e) => setName(e.target.value)} //**onchange untuk menangkap perubahan inputan user,
                    //  e.target.value untuk mengambil nilai terbaru dari inputan user */
                    className=" w-full border border-gray-300 rounded p-2" />
            </div>

            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Customer Phone
                </small>
                <input type="text" id="phone" value={phone}
                required
                    onChange={(e) => setPhone(e.target.value)}
                    className=" w-full border border-gray-300 rounded p-2" />
            </div>

            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Customer Address
                </small>
                <input type="text" id="address" value={address}
                required
                    onChange={(e) => setAddress(e.target.value)}
                    className=" w-full border border-gray-300 rounded p-2" />
            </div>

             <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Customer Username
                </small>
                <input type="text" id="username" value={username}
                required
                    onChange={(e) => setUsername(e.target.value)}
                    className=" w-full border border-gray-300 rounded p-2" />
            </div>

            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Customer Password
                </small>
                <input type="password" id="password" value={password}
                required

                    onChange={(e) => setPassword(e.target.value)}
                    className=" w-full border border-gray-300 rounded p-2" />
            </div>

            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Customer Number
                </small>
                <input type="text" id="customerNumber" value={customerNumber}
                required
                    onChange={(e) => setCustomerNumber(e.target.value)}
                    className=" w-full border border-gray-300 rounded p-2" />
            </div>

            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Customer Service ID
                </small>
                <select id="serviceId" value={serviceId} required onChange={(e) => setServiceId(parseInt(e.target.value) || 0)} className="w-full border border-gray-300 rounded p-2">
                    <option value="">Select Service</option>
                    {prop.services.map((item) => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>  
            <button type="submit" className="bg-sky-100 text-sky-600 border border-sky-600 px-3 py-1 rounded cursor-pointer shadow-xl mt-3 hover:bg-sky-200">
                Create Customer
            </button>

        </form>
    )
}