"use client";

import { getCookie } from "@/helper/cookies";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";

type Props = {
  id: number;
};
export default function DropBill(props: Props) {
    const router = useRouter()
  /** create function to handle delete customer */
  async function deleteBill() {
    try {
      if (!window.confirm("Are you sure you want to delete this bill?")) {
        return; //untuk menghentikan proses yang sedang berjlan
      }
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/bill/${props.id}`;
      const response = await fetch(url, {
        method: "delete",
        headers: {
          Authorization: `Bearer ${await getCookie(`token`)}`,
          "app-key": process.env.NEXT_PUBLIC_APP_KEY || "",
        },
      });
      const responseData = await response.json()
      if(!response.ok){
        toast.error(responseData?.message || "", { containerId:  `toastDeleteBill${props.id}`})
        return; //untuk menghentikan proses yang sedang berjlan
      }
      toast.success(responseData?.message || "", {containerId: `toastDeleteBill${props.id}`})
      setTimeout(() => router.refresh(), 1000.)
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div>
      <ToastContainer containerId={`toastDeleteBill${props.id}`} />
        <button
        type="button" 
        onClick={() => deleteBill()}
        className="px-3 py-1 text-sm bg-red-500 rounded text-white">
            Remove
        </button>   
    </div>
  )
}