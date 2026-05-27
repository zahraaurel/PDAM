import { getCookie } from "@/helper/cookies"
import Link from "next/link"
import SearchComponent from "@/components/Search"
import CardBills from "./card-bills"

export interface BillResponse {
    success: boolean
    message: string
    data: BillType[]
    count: number
}

export interface BillType {
    message: any
    id: number
    customer_id: number
    admin_id: number
    month: number
    year: number
    measurement_number: string
    usage_value: number
    price: number
    service_id: number
    paid: boolean
    owner_token: string
    createdAt: string
    updatedAt: string
    service: Service
    admin: Admin
    customer: Customer
    payments: any
    amount: number
    total_bill: number
}

export interface Service {
    id: number
    name: string
    min_usage: number
    max_usage: number
    price: number
    owner_token: string
    createdAt: string
    updatedAt: string
}

export interface Admin {
    id: number
    user_id: number
    name: string
    phone: string
    owner_token: string
    createdAt: string
    updatedAt: string
}

export interface Customer {
    id: number
    user_id: number
    customer_number: string
    name: string
    phone: string
    address: string
    service_id: number
    owner_token: string
    createdAt: string
    updatedAt: string
}

type billParams = {
    [key: string]: string | number | undefined
}

export async function getBills(params?: billParams): Promise<BillResponse> {
    try {
        const queryParams = params
            ? Object.keys(params)
                .filter((p) => params[p] !== undefined && params[p] !== "")
                .map((p) => `${p}=${encodeURIComponent(params[p] as string)}`)
                .join("&")
            : ""

        const url = `${process.env.NEXT_PUBLIC_BASE_URL}/bills${queryParams ? `?${queryParams}` : ""
            }`

        const token = await getCookie("token")

        const res = await fetch(url, {
            method: "GET",
            headers: {
                "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                Authorization: `Bearer ${token || ""}`,
            },
            cache: "no-store",
        })

        const responseData: BillResponse = await res.json()

        if (!res.ok) {
            return {
                success: false,
                message: responseData.message || "Failed to fetch bills",
                data: [],
                count: 0,
            }
        }

        return responseData
    } catch (error) {
        return {
            success: false,
            message: "Failed to get bills",
            data: [],
            count: 0,
        }
    }
}

type PageProp = {
    searchParams: {
        search?: string
    }
}

export default async function BillsPage({ searchParams }: PageProp) {
    const { search = "" } = searchParams

    const { success, message, data, count } = await getBills({ search })

    if (!success) {
        return (
            <div className="w-full p-5">
                Sorry, {message}
            </div>
        )
    }

    return (
        <div className="w-full h-dvh p-5 bg-gray-100">
            <h1 className="text-2xl font-bold">
                Bills Data
            </h1>
            <p className="text-sm text-slate-500">
                This page display list of our bills in PDAM
            </p>

            <SearchComponent keyword={search || ""} />


            <Link href="/admin/bill/add" className="ny-3">
                <button type="button" className="bg-green-50 text-green-500 border border-green-500 px-3 py-1 rounded my-1 cursor-pointer shadow-xl">
                    Add New Bill
                </button>
            </Link>

            <div className="flex flex-col gap-3 mt-4">
                {data.length === 0 ? (
                    <div className="text-center text-slate-500">
                        No data available
                    </div>
                ) : (
                    data.map((bill) => (
                        <CardBills
                            key={`bill-${bill.id}`}
                            bill={{
                                id: bill.id,
                                customer_id: bill.customer_id,
                                customer: bill.customer.name,
                                month: bill.month,
                                year: bill.year,
                                amount: bill.amount.toString(),
                                usage_value: bill.usage_value,
                                total_bill: bill.total_bill,
                                paid: bill.paid,
                                service: bill.service.name,
                            }}
                        />
                    ))
                )}
            </div>
        </div>
    )
}