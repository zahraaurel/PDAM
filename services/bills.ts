import { getCookie } from "@/helper/cookies";
import { Bills } from "@/types/bills";

export interface BillsResponse {
  success: boolean
  message: string
  data: Bills[]
  count: number
}

export async function getBills(): Promise<BillsResponse> {
    try {
        const url = `${process.env.NEXT_PUBLIC_BASE_URL}/bills`;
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
        const responseData: BillsResponse = await res.json()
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
            message: "Failed to get customers",
            data: [],
            count: 0
        }
    }
}
