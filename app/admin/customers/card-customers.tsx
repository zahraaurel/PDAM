import DropCustomer from "./drop"
import EditCustomer from "./edit/[id]/form"
import { CustomerType } from "./page"
import Link from "next/link"

type Props = {
    customers: CustomerType
}

export default function CardCustomers(props: Props) {
    return (
        <div className="w-full grid-cols-1 md:grid-cols-4 p-4 rounded shadow-xl">
            <div className="flex gap-x-3 items-center">
                <div className="flex-2">
                    <strong>Name</strong>
                    <div className="bg-slate-100 text-slate-500 px-5 py-3 rounded text-sm font-medium">
                        {props.customers.name}
                    </div>
                </div>
                <div className="flex-2">
                    <strong>Phone</strong>
                    <div className="bg-slate-100 text-slate-500 px-5 py-1 rounded text-sm font-medium">
                        {props.customers.phone}
                    </div>
                </div>
                <div className="flex-2">
                    <strong>Address</strong>
                    <div className="bg-slate-100 text-slate-500 px-5 py-1 rounded text-sm font-medium">
                        {props.customers.address}
                    </div>
                </div>
                <div className="flex-2">
                    <strong>Action</strong>
                    <div className="bg-slate-100 text-slate-500 py-1 rounded text-sm font-medium">
                      <div>
                        <DropCustomer id={props.customers.id} />
                      </div>
                    <Link href={`/admin/customers/edit/${props.customers.id}`}>
                    <button type="button" className="text-center bg-sky-500 hover:bg-sky-700 text-white px-3 py-1 rounded text-sm">
                        Edit
                    </button>
                   </Link>
                    </div>
                </div>

            </div>
        </div>

    )
}