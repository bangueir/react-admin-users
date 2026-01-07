import { useForm } from "react-hook-form"



export const ValidationForm2 = () => {
    const {register, handleSubmit,
         formState:{ errors}} = useForm()

    const onSubmit = (data) => {
        console.log(data)
    } 



    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className='form-group'>

                <label htmlFor='email'>Email</label>
                <input
                    type='text'
                    className="form-control"
                    placeholder="Email"
                    {...register('email',
                        { pattern: /^\S+@\S+$/i 
                         },
                        {
                        required: 'email is required'
                    })}
                ></input>
                {errors.email && <p>{errors.email.message}</p>}
            </div>
            <div className='form-group'>

                <label htmlFor='password'>Password</label>
                <input
                    type='password'
                    className='form-control'
                    placeholder="password"
                    {...register('password', {
                        required: "password is required",
                        minLength:{
                            value:8,
                            message: "Password must be at least 8 character"
                        }
                    })}
                ></input>
                {errors.password && <p>{errors.password.message}</p>}
            </div>
            <button className='btn btn-primary' type='submit'>Login</button>

        </form>
    )
}