import { useState } from "react"
import { useFetch } from "./useFetch"

export const useUser = (id) => {
    const initialUser = {
        id: 0,
        name: '',
        username: '',
        email: '',
        phone: '',
        website: ''
    }

    const { state } = useFetch('https://jsonplaceholder.typicode.com/users')
    const { data, isLoading, errors } = state
    const [user, setUser] = useState(initialUser)

    const filterUser = (users, value) => {
        if (!users) return 
        console.log(users)
        let item = users.find(item => item.id == value);
        return item
    }

    if (!errors) {
       
        let foundUser = filterUser(data, id);
        if (foundUser) {
            setUser(
                {
                    id: foundUser.id,
                    name: foundUser.name,
                    username: foundUser.username,
                    email: foundUser.email,
                    phone: foundUser.phone,
                    website: foundUser.website
                }
            )
        }

    }

    return {
        user
    }

}




