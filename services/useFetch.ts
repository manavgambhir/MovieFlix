import { useEffect, useState } from "react";

const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch: boolean = true) => {
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState<Error | null>(null)
    const [data,setData] = useState<T | null>(null)

    const fetchData = async () => {
        try{
            setLoading(true)
            const result = await fetchFunction()
            setData(result)
            setLoading(false)
            setError(null)
        }
        catch(err){
            setError(err instanceof Error ? err : new Error("An error occoured"))
        }
        finally{
            setLoading(false)
        }
    }

    const reset = () => {
        setLoading(false)
        setError(null)
        setData(null)
    }

    useEffect(() => {
        if(autoFetch){
            fetchData()
        }
    }, [])
    // return {reset:reset}
    return {reset,refech:fetchData,fetchData,loading,error,data}
}

export default useFetch;