import Link from "next/link";
const DashboardPage = () => {
    return (
        <div className="flex justify-center bg-gray-100  w-full h-dvh items-center">
            <div className="w-3/4 bg-white p-10 rounded-2xl shadow-lg max:w-1/2 lg:w-1/3">
                <h1 className="text-3xl font-bold text-center mb-4">Login Admin</h1>
                <p className="text-center text-gray-700">Welcome back admin!</p>
            </div>
        </div>
    );
}
export default DashboardPage;