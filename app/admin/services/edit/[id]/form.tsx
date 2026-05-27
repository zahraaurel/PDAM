"use client"

import { getCookie } from "@/helper/cookies";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast, ToastContainer } from "react-toastify";
import { Service } from "./page";

type Props = {
    service: Service
}

export default function FormEditService(props: Props) {

    const [name, setName] = useState<string>(props.service.name);
    const [price, setPrice] = useState<number>(props.service.price);
    const [minUsage, setMinUsage] = useState<number>(props.service.min_usage);
    const [maxUsage, setMaxUsage] = useState<number>(props.service.min_usage);

    const router = useRouter()
    const [isPending, startTransition] = useTransition()

    //create function to send data to backend api
    async function handleSave(e: React.FormEvent) { //event adlh nama kegiatan user
        try {
            e.preventDefault(); //biar ga reload
            const apiUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/services/${props.service.id}`;
            const requestData = {
                name,
                min_usage: Math.max(0, minUsage),
                max_usage: Math.max(0, maxUsage),
                price: Math.max(0, price)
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
                toast.warning(responseData?.message, { containerId: `toastAddService` });
                return;
            }

            toast.success(responseData?.message, { containerId: `toastAddService` });
            startTransition(() => {
                setTimeout(() => router.replace(`/admin/services`), 1000);
            })
        } catch (error) {
            console.log(error);
            toast.error(`Failed to edit service`, { containerId: `toastAddService` });
        }
    }

    return (
        <form onSubmit={handleSave}>
            <ToastContainer containerId={`toastAddService`} />
            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Service Name
                </small>
                <input type="text" id="name" value={name}
                    onChange={(e) => setName(e.target.value)}
                    className=" w-full border border-gray-300 rounded p-2" />
            </div>
            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Minimum Usage
                </small>
                <input type="number" id="min-usage" value={minUsage.toString()}
                    onChange={(e) => setMinUsage(Number(e.target.value))}
                    className=" w-full border border-gray-300 rounded p-2" />
            </div>
            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Maximum Usage
                </small>
                <input type="number" id="max-usage" value={maxUsage.toString()}
                    onChange={(e) => setMaxUsage(Number(e.target.value))}
                    className=" w-full border border-gray-300 rounded p-2" />
            </div>
            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Price of Service
                </small>
                <input type="number" id="price" value={price.toString()}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className=" w-full border border-gray-300 rounded p-2" />
            </div>
            <button type="submit" className="bg-sky-100 text-sky-600 border border-sky-600 px-3 py-1 rounded cursor-pointer shadow-xl mt-3 hover:bg-sky-200">
                Create Service
            </button>

        </form>
    )
}