"use client"

import { getCookie } from "@/helper/cookies";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast, ToastContainer } from "react-toastify";
import { Customer } from "./page";
import { ServiceType } from "../../../services/page";
type props = {
    services: ServiceType[];
}


type Props = {
    services: any;
    customer: Customer
}

export default function EditCustomer(props: Props) {

    const [name, setName] = useState<string>(props.customer.name);
    const [phone, setPhone] = useState<string>(props.customer.phone);
    const [address, setAddress] = useState<string>(props.customer.address);
    const [username, setUsername] = useState<string>(props.customer.username);
    const [password, setPassword] = useState<string>(props.customer.password);
    const [customerNumber, setCustomerNumber] = useState<string>(props.customer.customer_number);
    const [serviceId, setServiceId] = useState<number>(props.customer.service_id);

    const router = useRouter()
    const [isPending, startTransition] = useTransition()

    //create function to send data to backend api
    async function handleSave(e: React.FormEvent) { //event adlh nama kegiatan user
        try {
            e.preventDefault(); //biar ga reload
            const apiUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/customers/${props.customer.id}`;
            const requestData = {
                name,
                phone,
                address,
                username,
                password,
                customer_number: customerNumber,
                service_id: serviceId
            };
            const response = await fetch( //fetch nembak backend
                apiUrl,
                {
                    method: `PATCH`,
                    body: JSON.stringify(requestData),
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${await getCookie(`token`) || ""}`,
                        "app-key": process.env.NEXT_PUBLIC_APP_KEY || ""
                    },
                }
            )
            const responseData = await response.json();
            if (!response.ok) {
                toast.warning(responseData?.message, { containerId: `toastEditCustomer` });
                return;
            }

            toast.success(responseData?.message, { containerId: `toastEditCustomer` });
            startTransition(() => {
                setTimeout(() => router.replace(`/admin/customers`), 1000);
            })
        } catch (error) {
            console.log(error);
            toast.error(`Failed to edit customer`, { containerId: `toastEditCustomer` });
        }
    }

return (
        <form onSubmit={handleSave}>
            <ToastContainer containerId={`toastEditCustomer`} />
            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Customer Name
                </small>
                <input type="text" id="name" value={name}
                required
                    onChange={(e) => setName(e.target.value)}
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
                    {props.services.map((item: ServiceType) => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>  
            <button type="submit" className="bg-sky-100 text-sky-600 border border-sky-600 px-3 py-1 rounded cursor-pointer shadow-xl mt-3 hover:bg-sky-200">
                Edit Customer
            </button>

        </form>
    )
}