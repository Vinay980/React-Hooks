import { useDebugValue, useEffect } from "react"

const UseFetchAPI = (url = "", option = null) => {
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        setLoading(true)

        fetch(url, option).then(res => res.json())
            .then((data) => {
                setData(data);
                setError(null)
            }).catch((error) => {
                setError(error);
                setData(null)
            }).finally(() => setLoading(false))
    }, [url, option])
    useDebugValue("api fetch")
    return { data, error, loading }
}

export default UseFetchAPI