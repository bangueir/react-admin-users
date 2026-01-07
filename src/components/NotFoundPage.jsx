import React from 'react'
import { Link } from 'react-router-dom'

export const NotFoundPage = () => {
    return (
        <>
            <h3>Page Not Found 404</h3>
            {
                <Link to={"/"}>
                    <button>Home</button>
                </Link>
            }
        </>
    )
}
