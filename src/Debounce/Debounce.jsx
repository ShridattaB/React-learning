import React, { useEffect, useState } from "react"
export default function Debounce(){
    const[ scarchValue , setScarchValue]=useState("")
    useEffect(()=>{
        
    const timer= setTimeout(()=>{
           console.log(scarchValue);
        },1000)
        return (()=>{
            clearTimeout(timer)
        })
    },[scarchValue])


    return<>
<input placeholder="scarch..." type="text" onChange={(e)=>{setScarchValue(e.target.value)}}/>
    </>

}