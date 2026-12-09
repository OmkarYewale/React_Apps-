import React from 'react'
import { useParams, useSearchParams } from 'react-router'

export default function Student1() {
    // const {id} = useParams()
    const [searchParams,setSearchParams] =useSearchParams()

    const product = searchParams.get('pname')
    const price = searchParams.get('price')
    return (
        <div>
            <h2>Student 1 comp</h2>
            {/* <h2>Student ID : {id}</h2> */}

            <h2>product :{product}</h2>
            <h2>price :{price}</h2>

        </div>
    )
}
