"use client"

import { useRouter } from "next/navigation"
import { KeyboardEvent, useState } from "react"

type Props = {
    keyword: string
}
export default function SearchComponent(props: Props) {
    const router = useRouter()
    const [searchKeyword, setSearchKeyword] = useState<string>(props.keyword)

    /**function to handle search */
    function handleSearch(event: KeyboardEvent<HTMLInputElement>) {
        event.preventDefault() /**mencegah me reload seluruh halaman/ mencegar refresh page saat menekan toblol enter */
        if (event.key === `Enter`) { /**saat user menekan toblol enter */
            /**if user press "enter" on keyboard */
            const params = new URLSearchParams(window.location.search) /**mendapatkan params dari address */
            if (searchKeyword === ``) {
                params.delete(`search`)    /**menghapus params "search from url address" */
            } else {
                params.set(`search`, searchKeyword)
                /**add params "search" to url address */
            }
            router.push(`?${params.toString()}`) //**untuk pindah halaman */
        }

    }
    return (
        <div>
            <input
                type="text"
                id="search"
                value={searchKeyword}
                onChange={e => setSearchKeyword(e.target.value)}
                onKeyUp={handleSearch}
                className="w-1/2 p-2  px-3 py-1 rounded my-5 border"
                placeholder="Input your keryword to search..."
            />
        </div>
    )
}