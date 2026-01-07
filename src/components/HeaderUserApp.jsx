import { Link } from "react-router-dom"
import { useFormState } from "../hooks/useFormState"



export const HeaderUserApp = ({ handleClick, handleKeyDown }) => {

    const initialForm = {
        search: ''
    }
    const { formState, onInputChange } = useFormState(initialForm)

    const { search } = formState

    return (
        <div className='flex flex-col items-center'>
            <input type='text'
                placeholder='search for name'
                name="search"
                value={search}
                onChange={onInputChange} onKeyDown={handleKeyDown} ></input>

            {<Link to={`/user/add`}>

                <button className="btn btn-secundary">Add User</button>
            </Link>}

            {/* {<link to="user/add">
        
        <button className="btn btn-primary" onClick={handleClick}>Add User</button>
        </link>} */}

        </div>

    )
}
