import { useFormState } from "../hooks/useFormState"

export const LoginApp = () => {
    
    const initialForm = {
            userName: "",
            email: "",
            password: ""
        }
    
    const {formState, onInputChange} = useFormState(initialForm)

    const { userName, email, password} = formState

    

    const onSubmit = (event) => {
        event.preventDefault()
        console.log(formState)

    }
    return (
            <form onSubmit={onSubmit}>

                <div className='form-group'>

                    <label htmlFor='userName'>User Name</label>
                    <input
                        type='text'
                        className='form-control'
                        name="userName"
                        placeholder='type user name'
                        onChange={onInputChange}
                        value={userName}
                    ></input>
                </div>
                <div className='form-group'>

                    <label htmlFor='email'>Email</label>
                    <input
                        type='text'
                        className='form-control'
                        name="email"
                        placeholder='type email'
                        onChange={onInputChange}
                        value={email}
                    ></input>
                </div>
                <div className='form-group'>

                    <label htmlFor='password'>Password</label>
                    <input
                        type='password'
                        className='form-control'
                        name="password"
                        onChange={onInputChange}
                        value={password}
                    ></input>
                </div>
                <button  className='btn btn-primary' type='submit'>Login</button>

            </form>
        
    )
}
