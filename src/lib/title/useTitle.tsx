import { useEffect } from "react";

export default function useTitle(title:string){
    useEffect(()=>{
        window.document.title=title
    },[])
}