import { useState } from "react";

export const ValidationForm = () => {
    const initialErrors = {
        email: '',
        password: ''
    }
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState(initialErrors)

    const handleSubmit = (event) => {
        event.preventDefault()

        setErrors({ email: '', password: '' })
        if (!email.includes('@')) {
            setErrors({ ...errors, email: 'Email must include @' })
            return
        }

        if (password.length < 8) {
             setErrors({ ...errors, password: 'password must be at least 8 chars' })
            return
        }

        console.log("form submitted")
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className='form-group'>

                <label htmlFor='email'>Email</label>
                <input
                    type='text'
                    className='form-control'
                    name="email"
                    placeholder='type email'
                    onChange={(e) => {setEmail(e.target.value)}}
                    value={email}
                ></input>
                {errors.email && <div className="text text-red">{errors.email} </div>}
            </div>
            <div className='form-group'>

                <label htmlFor='password'>Password</label>
                <input
                    type='password'
                    className='form-control'
                    name="password"
                    onChange={(e) => {setPassword(e.target.value)}}
                    value={password}
                ></input>
                {errors.password && <div className="text text-red">{errors.password} </div>}
            </div>
            <button className='btn btn-primary' type='submit'>Login</button>

        </form>
    )
}