import { redirect } from "next/navigation";

export const  removeToken = ()=>{
    localStorage.removeItem('token');
    return redirect('/login')
}