import { useForm } from "react-hook-form"
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { fetchData } from '../helpers/fetchData'




export const AdminUserApp = () => {
    const { id } = useParams()
    const url = 'https://jsonplaceholder.typicode.com/users'

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue
    } = useForm()

    //const [usuario, setUser] = useState(initialUser)

    setValue('fieldName', 'newValue', { shouldValidate: true, shouldDirty: true, shouldTouch: true });


    const getUser = async () => {
        console.log(id)
        const { data, isLoading, errors } = await fetchData(url)
        if (data) {
            const fuser = data.find(item => item.id == id)
            if (fuser) {
                setValue('name', fuser.name)
                setValue('username', fuser.username)
                setValue('email', fuser.email)
                setValue('phone', fuser.phone)
                setValue('website', fuser.website)
               
            }
        }
    }

    const onSubmit = (data) => {
        console.log(data)
        if (id){
            console.log('update')
        }
        else {
            console.log('add user')
        }
    }


    useEffect(() => {
        if (!id) return
        getUser()

    }, [id]);


    return (

        <form onSubmit={handleSubmit(onSubmit)}>

            <div className='form-group'>

                <label htmlFor="name">Name:</label>
                <input type="text"
                    className='form-control'
                    name='name'
                    placeholder='Type Name'
                    {...register("name",
                        { require: "Name is required" })}
                />
                {errors.name && <p>{errors.name.message}</p>}
            </div>
            <div className='form-group'>

                <label htmlFor="email">User name:</label>
                <input type="text"
                    className='form-control'
                    name='username'
                    placeholder='Type username'
                    {...register("username",
                        { require: "UserName is required" })}
                />
                {errors.username && <p>{errors.username.message}</p>}
            </div>
            <div className='form-group'>

                <label htmlFor="email">Email:</label>
                <input type="text" id='email'
                    className='form-control'
                    name='email'
                    placeholder='Type email'
                    {...register("email",
                        { require: "Email is required" })}
                />
                {errors.email && <p>{errors.email.message}</p>}
            </div>

            <div className='form-group'>

                <label htmlFor="phone">Phone:</label>
                <input type="text"
                    className='form-control'
                    name='phone'
                    placeholder='Type phone'
                    {...register("phone",
                        { require: "Phone is required" })}
                />
                {errors.phone && <p>{errors.phone.message}</p>}
            </div>
            <div className='form-group'>

                <label htmlFor="website">Website:</label>
                <input type="text" id='website'
                    className='form-control'
                    name='website'
                    placeholder='Type website'
                    {...register("website",
                        { require: "Website is required" })}
                />
                {errors.website && <p>{errors.website.message}</p>}
            </div>
            <button className='btn btn-primary' type='submit'>Aceptar</button>


            {<Link to={`/users`}>
                <button className="btn btn-primary">Cancel</button>
            </Link>}
        </form>
    )
}
