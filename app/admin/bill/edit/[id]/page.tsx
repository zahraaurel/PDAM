import { getCookie } from "@/helper/cookies";
import FormEditBill from "./form";

// ===== GET BILL =====
async function getBill(id: string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/bill/${id}`, {
        headers: {
            "Authorization": `Bearer ${await getCookie("token") || ""}`,
            "app-key": process.env.NEXT_PUBLIC_APP_KEY || ""
        },
        cache: "no-store"
    });

    return res.json();
}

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

export default async function EditBillPage({
    params
}: {
    params: { id: string }
}) {

    if (!params?.id) {
        return <div className="p-5">ID tidak ditemukan</div>;
    }

    const billRes = await getBill(params.id);
    const customersRes = await getCustomers();
    const servicesRes = await getServices();

    if (!billRes.success) {
        return <div className="p-5">Error: {billRes.message}</div>;
    }

    return (
        <div className="p-5">
            <h1 className="text-2xl font-bold">Edit Bill</h1>

            <FormEditBill
                bill={billRes.data}
                customers={customersRes.data}
                services={servicesRes.data}
            />
        </div>
    );
}