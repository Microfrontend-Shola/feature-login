import { useMutation } from "@tanstack/react-query";
import { parsePublicAssetsPath } from "../utils/helper";
import { PostLogin } from "../services/auth/auth";
import { useNavigate } from "react-router";
import useTitle from "../lib/title/useTitle";


export default function Login() {
  useTitle("Login")
  const { mutateAsync, isPending } = useMutation({
    mutationFn: async ({ username, password }: { username: string; password: string }) => {
      return PostLogin(username, password);
    },
  })

  const navigate=useNavigate()


  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)
    const username = formData.get("username") as string
    const password = formData.get("password") as string

    try {
      const res=await mutateAsync({
        username,
        password
      })

      const token=res.data.token
      localStorage.setItem("MF_TOKEN",token)
      navigate("/")
    } catch (error) {
      const castError = error as Error
      alert(castError.message)
    }

  }
  return (
    <>
 
    <div className="min-h-screen max-w-[1440px] mx-auto">
      <div className="p-10">
        <h1 className="text-center text-3xl mt-20 font-bold">Login App</h1>
        <img width={300} height={100} src={parsePublicAssetsPath("/bocchi.jpg")} alt="bocchi crying" className="mx-auto" />
        <form onSubmit={handleSubmit} action="" className="flex flex-col gap-5 w-fit mx-auto">
          <div className="flex flex-col gap-1">
            <label htmlFor="username">Username</label>
            <input type="text" placeholder="Username" id="username" name="username" className="border p-2 w-fit rounded" required autoComplete="username"/>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password">Password</label>
            <input type="password" placeholder="Password" id="password" name="password" className="border p-2 w-fit rounded" required autoComplete="current-password"/>
          </div>
          <button className="bg-red-300 p-2 rounded" disabled={isPending}>{isPending ? 'Loading...' : 'Login'}</button>
        </form>
      </div>
    </div>
    </>
  )
}