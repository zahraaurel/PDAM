"use client"

import { getCookie } from "@/helper/cookies";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast, ToastContainer } from "react-toastify";

type CustomerType = {
    id: number;
    name: string;
};

type Props = {
    services: any;
    customers: CustomerType[]; 
    bill: {
        id: number
        customer_id: number
        customer: string
        month: number
        year: number
        amount: string
        usage_value: number
        total_bill: number
        paid: boolean
    }
}

export default function FormAddBill(props: Props) {

    const [customerId, setCustomerId] = useState<number>(props.bill.customer_id); 

    const [month, setMonth] = useState<number>(props.bill.month);
    const [year, setYear] = useState<number>(props.bill.year);
    const [usageValue, setUsageValue] = useState<number>(props.bill.usage_value);
    const [amount, setAmount] = useState<string>(props.bill.amount);
    const [paid, setPaid] = useState<boolean>(props.bill.paid);
    const [serviceId, setServiceId] = useState<number>(0);

    const router = useRouter()
    const [, startTransition] = useTransition()

    async function handleSave(e: React.FormEvent) {
        try {
            e.preventDefault();

            const apiUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/bills/${props.bill.id}`;

            const requestData = {
                customer_id: customerId, 
                month,
                year,
                amount,
                usage_value: usageValue,
                paid
            };

            const response = await fetch(apiUrl, {
                method: "POST",
                body: JSON.stringify(requestData),
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${await getCookie(`token`) || ""}`,
                    "app-key": process.env.NEXT_PUBLIC_APP_KEY || ""
                },
            });

            const responseData = await response.json();

            if (!response.ok) {
                toast.warning(responseData?.message, { containerId: `toastBill` });
                return;
            }

            toast.success(responseData?.message, { containerId: `toastBill` });

            startTransition(() => {
                setTimeout(() => router.replace(`/admin/bills`), 1000);
            });

        } catch (error) {
            console.log(error);
            toast.error(`Failed to update bill`, { containerId: `toastBill` });
        }
    }

    return (
        <form onSubmit={handleSave}>
            <ToastContainer containerId={`toastBill`} />

           
            <div className="my-2 flex flex-col">
                <small className="font-semibold text-sky-500">
                    Customer
                </small>

                <select
                    value={customerId}
                    required
                    onChange={(e) => setCustomerId(parseInt(e.target.value))}
                    className="w-full border border-gray-300 rounded p-2"
                >
                    <option value="">Select Customer</option>

                    {props.customers.map((cust) => (
                        <option key={cust.id} value={cust.id}>
                            {cust.name}
                        </option>
                    ))}
                </select>
            </div>

            
            <div className="my-2 flex flex-col">
                <small className="font-semi-bold text-sky-500">
                    Customer Service ID
                </small>
                <select
                    id="serviceId"
                    value={serviceId}
                    required
                    onChange={(e) => setServiceId(parseInt(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded p-2"
                >
                    <option value="">Select Service</option>
                    {props.services.map((item: any) => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>

            
            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Month</small>
                <input type="number" value={month} required min="1" max="12"
                    onChange={(e) => setMonth(Number(e.target.value))}
                    className="w-full border rounded p-2" />
            </div>

            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Year</small>
                <input type="number" value={year} required
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full border rounded p-2" />
            </div>

            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Usage Value</small>
                <input type="number" value={usageValue} required
                    onChange={(e) => setUsageValue(Number(e.target.value))}
                    className="w-full border rounded p-2" />
            </div>

            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Amount</small>
                <input type="text" value={amount} required
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full border rounded p-2" />
            </div>

            <div className="my-2 flex flex-col">
                <small className="text-sky-500">Status</small>
                <select value={paid ? "true" : "false"} required
                    onChange={(e) => setPaid(e.target.value === "true")}
                    className="w-full border rounded p-2">
                    <option value="false">Unpaid</option>
                    <option value="true">Paid</option>
                </select>
            </div>

            <button type="submit"
                className="bg-sky-100 text-sky-600 border border-sky-600 px-3 py-1 rounded mt-3 hover:bg-sky-200">
                Add Bill
            </button>
        </form>
    )
}