import useTitle from "../lib/title/useTitle"

export default function NotFound(){
    useTitle("Not Found")
    return <>
   
    <div className="h-screen max-w-[1440px] mx-auto flex flex-col justify-center items-center gap-10">
        <img src="/bocchi-stress.jpg" width={300} alt="bocchi stress expression" />
        <h1 className="text-6xl">Ooopsss. Not found </h1>
    </div>
    </>
}