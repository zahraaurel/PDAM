import Link from "next/link"
import DropBill from "./drop"
import { ReactNode } from "react"

type Props = {
  bill: {
    [x: string]: ReactNode
    id: number
    customer_id: number
    customer: string
    month: number
    year: number
    amount: string
    usage_value: number
    total_bill: number
    paid: boolean
    service: string
  }
}

export default function CardBills(props: Props) {
  return (
    <div className="w-full grid-cols-1 md:grid-cols-4 p-4 rounded shadow-xl bg-white">
      <div className="flex gap-x-3 items-center flex-wrap">

        <div className="flex-2">
          <strong>Customer ID</strong>
          <div className="bg-slate-100 text-slate-500 px-5 py-2 rounded text-sm font-medium">
            {props.bill.customer_id}
          </div>
        </div>

        <div className="flex-2">
          <strong>Customer Name</strong>
          <div className="bg-slate-100 text-slate-500 px-5 py-2 rounded text-sm font-medium">
            {props.bill.customer}
          </div>
        </div>

        <div className="flex-2">
          <strong>Service Name</strong>
          <div className="bg-slate-100 text-slate-500 px-5 py-2 rounded text-sm font-medium">
            {props.bill.service}
          </div>
        </div>

        <div className="flex-2">
          <strong>Month / Year</strong>
          <div className="bg-slate-100 text-slate-500 px-5 py-2 rounded text-sm font-medium">
            {props.bill.month} / {props.bill.year}
          </div>
        </div>


        <div className="flex-2">
          <strong>Usage</strong>
          <div className="bg-slate-100 text-slate-500 px-5 py-2 rounded text-sm font-medium">
            {props.bill.usage_value}
          </div>
        </div>

        <div className="flex-2">
          <strong>Total Bills</strong>
          <div className="bg-slate-100 text-slate-500 px-5 py-2 rounded text-sm font-medium">
            {props.bill.amount}
          </div>
        </div>

        <div className="flex-2">
          <strong>Status</strong>
          <div className={`px-5 py-2 rounded text-sm font-medium ${props.bill.paid ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
            }`}>
            {props.bill.paid ? "Paid" : "Unpaid"}
          </div>
        </div>

        <div className="flex-2">
          <strong>Action</strong>
          <div className="bg-slate-100 text-slate-500 py-2 px-2 rounded text-sm font-medium flex gap-2">
            <DropBill id={props.bill.id} />
            <Link
              href={`/admin/bill/edit/${props.bill.id}`}
              className="bg-sky-500 hover:bg-sky-700 text-white px-3 py-1 rounded text-sm inline-block"
            >
              Edit
            </Link>

          </div>
        </div>

      </div>
    </div>
  )
}