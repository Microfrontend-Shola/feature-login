import { parsePublicAssetsPath } from "./utils/helper";

export default function App() {
  return (
    <div className="min-h-screen max-w-[1440px] mx-auto">
      <div className="p-10">
        <h1 className="text-center text-3xl mt-20 font-bold">Login App</h1>
        <img width={300} height={100} src={parsePublicAssetsPath("/bocchi.jpg")} alt="bocchi crying" className="mx-auto" />
        <form action="" className="flex flex-col gap-5 w-fit mx-auto">
          <div className="flex flex-col gap-1">
            <label htmlFor="username">Username</label>
            <input type="text" placeholder="Username" id="username" name="username"  className="border p-2 w-fit rounded"/>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password">Password</label>
            <input type="text" placeholder="Password" id="password" name="password" className="border p-2 w-fit rounded"/>
          </div>
          <button className="bg-red-300 p-2 rounded">Login</button>
        </form>
      </div>
    </div>
  )
}