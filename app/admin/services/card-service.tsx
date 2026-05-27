import DropService from "./drop"
import { ServiceType } from "./page"
import Link from "next/link"

type Props = {
    service: ServiceType
}

export default function CardService(props: Props) {
    return (
        <div className="w-full md:max-w-88 p-5 rounded shadow-xl">
            <div className="flex flex-col gap-x-7">
                <strong>{props.service.name}</strong>
                <div className="bg-sky-500 text-white px-3 py-1 rounded text-sm">
                    Rp. {props.service.price}
                </div>
            </div>
            <div className="flex justify-between items-center">
                <div className="bg-slate-100 text-slate-500 px-3 py-1 rounded text-sm font-medium">
                    Min.Usage : {props.service.min_usage}
                </div>
                <div className="bg-slate-100 text-slate-500 px-3 py-1 rounded text-sm font-medium">
                    Max.Usage : {props.service.max_usage}
                </div>
                <div className="bg-slate-100 text-slate-500 px-3 py-1 rounded text-sm font-medium">
                    Service ID : {props.service.id}
                </div>
            </div>
            <div className="my-3 flex gap-2 items-center">
                <Link href={`/admin/services/edit/${props.service.id}`}>
                    <button type="button" className="bg-sky-500 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded text-sm">
                        Edit Service
                    </button>
                </Link>
                <DropService id={props.service.id}/>
            </div>
        </div>

    )
}