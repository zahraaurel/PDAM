"use client"

import { getCookie } from "@/helper/cookies";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast, ToastContainer } from "react-toastify";

type Props = {
    services: any[];
    customers: any[];
    bill: any;
}

export default function EditBill(props: Props) {

    
    const [customerId, setCustomerId] = useState<number>(props.bill.customer_id);
    const [serviceId, setServiceId] = useState<number>(props.bill.service_id || 0);
    const [month, setMonth] = useState<number>(props.bill.month);
    const [year, setYear] = useState<number>(props.bill.year);
    const [usageValue, setUsageValue] = useState<number>(props.bill.usage_value);
    const [amount, setAmount] = useState<string>(props.bill.amount);
    const [paid, setPaid] = useState<boolean>(props.bill.paid);

    const router = useRouter()
    const [, startTransition] = useTransition()

    async function handleSave(e: React.FormEvent) {
        try {
            e.preventDefault();

            const apiUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/bill/${props.bill.id}`;

            const requestData = {
                customer_id: customerId,
                service_id: serviceId,
                month,
                year,
                usage_value: usageValue,
                amount,
                paid
            };

            const response = await fetch(apiUrl, {
                method: "PATCH", 
                body: JSON.stringify(requestData),
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${await getCookie(`token`) || ""}`,
                    "app-key": process.env.NEXT_PUBLIC_APP_KEY || ""
                },
            });

            const responseData = await response.json();

            if (!response.ok) {
                toast.warning(responseData?.message, { containerId: `toastEditBill` });
                return;
            }

            toast.success(responseData?.message, { containerId: `toastEditBill` });

            startTransition(() => {
                setTimeout(() => router.replace(`/admin/bill`), 1000);
            });

        } catch (error) {
            console.log(error);
            toast.error(`Failed to edit bill`, { containerId: `toastEditBill` });
        }
    }

    return (
        <form onSubmit={handleSave}>
            <ToastContainer containerId={`toastEditBill`} />

            {/* CUSTOMER */}
            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Customer</small>
                <select
                    value={customerId}
                    onChange={(e) => setCustomerId(Number(e.target.value))}
                    className="w-full border rounded p-2"
                >
                    <option value="">Select Customer</option>
                    {props.customers.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* SERVICE */}
            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Service</small>
                <select
                    value={serviceId}
                    onChange={(e) => setServiceId(Number(e.target.value))}
                    className="w-full border rounded p-2"
                >
                    <option value="">Select Service</option>
                    {props.services.map((s) => (
                        <option key={s.id} value={s.id}>
                            {s.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* MONTH */}
            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Month</small>
                <input
                    type="number"
                    value={month}
                    onChange={(e) => setMonth(Number(e.target.value))}
                    className="w-full border rounded p-2"
                />
            </div>

            {/* YEAR */}
            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Year</small>
                <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full border rounded p-2"
                />
            </div>

            {/* USAGE */}
            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Usage Value</small>
                <input
                    type="number"
                    value={usageValue}
                    onChange={(e) => setUsageValue(Number(e.target.value))}
                    className="w-full border rounded p-2"
                />
            </div>

            {/* AMOUNT */}
            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Amount</small>
                <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full border rounded p-2"
                />
            </div>

            {/* STATUS */}
            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Status</small>
                <select
                    value={paid ? "true" : "false"}
                    onChange={(e) => setPaid(e.target.value === "true")}
                    className="w-full border rounded p-2"
                >
                    <option value="false">Unpaid</option>
                    <option value="true">Paid</option>
                </select>
            </div>

            <button
                type="submit"
                className="bg-sky-100 text-sky-600 border border-sky-600 px-3 py-1 rounded mt-3 hover:bg-sky-200"
            >
                Edit Bill
            </button>
        </form>
    );
}