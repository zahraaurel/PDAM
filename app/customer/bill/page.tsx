import { getBills } from "@/app/admin/bill/page";

const BillPage = async () => {
    const BillResponse = await getBills();
    return (
        <div className=" flex flex-col bg-white-full h-dvh">
            <h1 className="text-3xl font-bold mb-4">Bill Page</h1>
            <p>Selamat datang di halaman Bill Customer</p>
            <table className="w-full mt-4 border">
                <tr> 
                    <th>No</th> <th>Nama Bulan</th> <th>Status</th> <th>Bukti Bayar</th> <th>Aksi</th>
                </tr>
            </table>
        </div>
    );
};

export default BillPage;