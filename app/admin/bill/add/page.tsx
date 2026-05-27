import { getCookie } from "@/helper/cookies";
import FormAddBill from "./form";

type CustomerType = {
    id: number;
    name: string;
};

type ServiceType = {
    id: number;
    name: string;
};

// ===== GET CUSTOMERS =====
async function getCustomers() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/customers`, {
        headers: {
            "Authorization": `Bearer ${await getCookie("token") || ""}`,
            "app-key": process.env.NEXT_PUBLIC_APP_KEY || ""
        },
        cache: "no-store"
    });

    return res.json();
}

// ===== GET SERVICES =====
async function getServices() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/services`, {
        headers: {
            "Authorization": `Bearer ${await getCookie("token") || ""}`,
            "app-key": process.env.NEXT_PUBLIC_APP_KEY || ""
        },
        cache: "no-store"
    });

    return res.json();
}

export default async function AddBillPage() {
    const customers = await getCustomers();
    const services = await getServices();

    return (
        <div className="p-5">
            <h1 className="text-xl font-bold">Add Bill</h1>

            <FormAddBill
                bill={{
                    id: 0,
                    customer_id: 0,
                    customer: "",
                    month: 1,
                    year: new Date().getFullYear(),
                    amount: "",
                    usage_value: 0,
                    total_bill: 0,
                    paid: false
                }}
                customers={customers.data}
                services={services.data}
            />
        </div>
    );
}