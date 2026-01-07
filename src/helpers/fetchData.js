export const fetchData = async (url) => {
    try {
        const response = await fetch(url)
        const data = await response.json()

        return {
            data,
            isLoading: false,
            errors:null
        }

    }
    catch (error) {
        console.log(error)
        return {
            data:null,
            isLoading: true,
            errors:error

        }
    }

}
