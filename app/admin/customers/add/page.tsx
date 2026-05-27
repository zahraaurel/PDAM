import { getCookie } from "@/helper/cookies";
import { ServiceResponse } from "../../services/page";
import FormAddCustomers from "./form";

async function getServices(): Promise<ServiceResponse> {
    try {
        const url = `${process.env.NEXT_PUBLIC_BASE_URL}/services`
        const response = await fetch(
            url,
            {
                method: `GET`,
                headers: {
                    "app-key": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer ${await getCookie(`token`)}`
                },
                cache: `no-store`
            }
        )

        //convert response to json//
        const responsedata: ServiceResponse = await response.json()
        if (!response.ok) {
            return {
                success: false,
                message: responsedata.message,
                data: [],
                count: 0
            }
        }

        return responsedata

    } catch (error) {
        return {
            success: false,
            message: "Failed to fetch services",
            data: [],
            count: 0
        }
    }
}

export const dynamic = "force-dynamic"
export default async function AddCustomerPpage() {
    const { success, message, data, count } = await getServices()
    return (
        <div className="w-full p-5">
            <h1 className="text-2xl font-bold">
                Add New Customers
            </h1>
            <p className="text-slate-500">
                This page to add new customer for PDAM class
            </p>
            <FormAddCustomers services={data} />
        </div>
    )
}