import { getCookie } from "@/helper/cookies";
import Link from "next/link";
import { CustomerType } from "../../page";
import { getServices } from "@/app/admin/services/page";
import EditCustomer from "./form";

export interface CustomerResponse {
  success: boolean;
  message: string;
  data: Customer;
}

export interface Customer {
  password: string | (() => string);
  username: string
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
  user: CustomerType
}

/**membuat funtion untuk mendapatkan customer bedasarkan id yang di tentukan */
async function getCustomerById(id: string): Promise<Customer | null> {
  try {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/customers/${id}`;
    const response = await fetch(url, {
      method: `GET`,
      headers: {
        Authorization: `Bearer ${await getCookie("token")}`,
        "App-key": process.env.NEXT_PUBLIC_APP_KEY || "",
      },
    });

    const responseBody: CustomerResponse = await response.json();
    if (!response.ok) {
      return null;
    }
    return responseBody.data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

type PageProp = {
  params: Promise<{
    id: string; /**define parameter URL that sent id as name of data, mengirimkan sebuah data dinamain id */
  }>;
};
export const dynamic = "force-dynamic";
export default async function EditServicePage(props: PageProp) {
  const { success, message, data, count } = await getServices()
  /**grab value of ID that sent to URL parameter,mengambil nilai ID */
  const id = (await props.params).id;
  /**grab data customers from BE based on selected "id" */
  const selectedCustomer = await getCustomerById(id);
  if (selectedCustomer === null) {
    return (
      <div className="w-full p-5">
        <p className="p-3 bg-yellow-50 rounded">
          Sorry, customer data id {id} does not exists
        </p>
      </div>
    );
  }
  return (
    <div className="w-full p-5">
      <h1 className="text-2xl font-bold">Edit Service</h1>
      <p className="text-sm text-slate-500">
        This page use to update selected service, ensure you data is completed
      </p>
      
      <div className="my-5 text-slate-600 font-semibold flex flex-wrap items-center gap-3">
        <Link href={"/admin/customers"}>
            Customers
        </Link>
        <div>&gt;</div> 
        Edit {selectedCustomer.name}
      </div>

            <EditCustomer customer={selectedCustomer} services={data} />
    </div>
  );
}