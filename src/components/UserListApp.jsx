import { Link } from "react-router-dom"
import { useFetch } from "../hooks/useFetch"
import { HeaderUserApp } from "./HeaderUserApp"
import { useState } from "react"



export const UserListApp = () => {

    const [searchText, setSearchText] = useState('');
    const { state } = useFetch('https://jsonplaceholder.typicode.com/users', searchText)
    const { data, isLoading, errors } = state

    const handleClickAdd = () => {
        console.log('adicionar')

    }

    const handleKeyDownSearch = (event) => {
        if (event.keyCode === 13){
            setSearchText(event.target.value)
        }
    }


    return (
        <>
            {isLoading ?
                <h1>Loading...</h1>
                : errors ?
                    <h4>ha ocurrido un error {errors}</h4>
                    :
                    <div className="flex flex-col gap-2 items-center md:items-start">

                        <HeaderUserApp  handleClick={handleClickAdd} handleKeyDown={handleKeyDownSearch}/>
                        <table className="table">
                            <thead>
                                <tr>
                                    <th scope="col">id</th>
                                    <th scope="col">username</th>
                                    <th scope="col">email</th>
                                    <th scope="col">website</th>
                                    <th scope="col"></th>
                                    <th scope="col"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map(user => {
                                    return (<tr key={user.id} id={user.id}>
                                        <th scope="row">{user.id}</th>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>{user.website}</td>
                                        <td>
                                            {<Link to={`/user/edit/${user.id}`}>

                                                <button className="btn btn-secundary">Edit</button>
                                            </Link>}

                                        </td>
                                        <td>
                                            <button className="btn btn-secundary"> Delete </button>
                                        </td>
                                    </tr>)
                                })}
                            </tbody>
                        </table>
                    </div>
            }
        </>
    )
}
