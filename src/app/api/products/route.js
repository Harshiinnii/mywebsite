import plpResponse from "@/app/components/productpage/plpdata";
import { NextResponse } from "next/server";

export async function GET(){
        await new Promise(res=>setTimeout(res,1000))
        return NextResponse.json(plpResponse.results.products.hits.map(item=>item._source))
}