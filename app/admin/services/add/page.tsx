import FormAddService from "./form";

//desain inputan serviices
export default async function AddServicePage() { //**function adalah sebuah tugas cont tugas utama di sklh adalah belajar (main function) sub function cont agama fungsnya membantu main function jd semakin bnyk funct */
    return ( //**function adalah tugas2 yg kemudian disatukan di main function */
        <div className="w-full p-5 bg-gray-100 h-dvh"> 
            <h1 className="text-2xl font-bold">
                Add New Service
            </h1>
            <p className="text-sm text-slate-500">
                This page contains form to add a new service. Ensure that you fill correctly.
            </p>
            <FormAddService />
        </div>
    )
}