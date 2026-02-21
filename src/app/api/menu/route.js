import Menudata from "@/app/components/dheader/Menudata"

export async function GET(){
    await new Promise(res=>setTimeout(res,1000))
    return Response.json(Menudata)
}