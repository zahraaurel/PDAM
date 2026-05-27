import { getCookie } from "@/helper/cookies"
import { cache } from "react"
import CardService from "./card-service"
import Link from "next/link"
import SearchComponent from "@/components/Search"

export interface ServiceResponse {
    success: boolean
    message: string
    data: ServiceType[]
    count: number
}

export interface ServiceType  {
    id: number
    name: string
    min_usage: number
    max_usage: number
    price: number
    owner_token: string
    createdAt: string
    updatedAt: string
}

//create function to get all services from Backend API
type serviceParams = {
    [key: string]: string | number | undefined //**membuat tipe data untuk parameter fungsi getServices, dimana key nya adalah string dan value nya bisa string, number atau undefined */
}
export async function getServices(params?: serviceParams): Promise<ServiceResponse> { //**komunikasi dari backend u n tuk mendapat data */
    try {//**parameter fungsi adalah data yg akan diolah di fungsi */

        const queryParams = params ?
            Object.keys(params)
                .filter(p => typeof params[p] !== `undefined`) //**tergantung isi params jika undifined panggil keys dari para */
                .map(p => `${p}=${params[p]}`) //**mengubah params menjadi query string untuk ditambahkan ke url */
                .join(`&`) : ""; //**menggabungkan query string dengan & sebagai pemisah, jika params tidak ada maka queryParams akan menjadi string kosong */
        const url = `${process.env.NEXT_PUBLIC_BASE_URL}/services?${queryParams}`; //**membuat url untuk request ke backend API, dengan menambahkan query string jika ada */
        const res = await fetch(url, {
            method: "GET",
            headers: {
                "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                "Authorization": `Bearer ${await getCookie(`token`) || ""}`
            },
            cache: "no-store" //biar data selalu terbaru
        }
        )
        //convert response to json
        const responseData: ServiceResponse = await res.json()
        if (!res.ok) {
            return {
                success: false,
                message: responseData.message,
                data: [],
                count: 0
            }
        }
        return responseData;

    } catch (error) {
        return {
            success: false,
            message: "Failed to get services",
            data: [],
            count: 0
        }
    }
}

type PageProp = {
    searchParams: Promise<{
        search?: string
    }>
}

export default async function ServicePage(props: PageProp) {
    const searchParams = await props.searchParams; //**di function ini ada properti (bagian dari sebuah halaman) page props (membaca sebuah data dari url bernama search) */
    const { search = "" } = searchParams;
    const { success, message, data, count } = await getServices({ search });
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
                Service Data
            </h1>
            <p className="text-sm text-slate-500">
                This page display list of our service in PDAM
            </p>
            
             <SearchComponent keyword={search || ""} />

            <Link href="/admin/services/add" className="ny-3">
                <button type="button" className="bg-green-50 text-green-500 border border-green-500 px-3 py-1 rounded my-1 cursor-pointer shadow-xl">
                    Add New Service
                </button>
            </Link>


            {
                count == 0 ? (
                    <div className="w-full rounded p-5 bg-yellow-50 text-yellow-500 font-semibold">
                        There are no data to display
                    </div>
                ) : (
                    <div className="flex flex-wrap gap-5 items-start justify-center">
                        {/* Display services in grid */}
                        {
                            data.map(service => (
                                <CardService
                                    key={`keyService-${service.id}`}
                                    service={service}
                                />
                            ))
                        }
                    </div>
                )
            }
        </div>
    )
}