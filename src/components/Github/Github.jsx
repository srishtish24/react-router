import React from 'react'
import { useLoaderData } from 'react-router-dom'
function Github() {
    const data = useLoaderData()
  return (
    <div className='text-center m-4 bg-gray-600 text-white'>Github Followers: {data.followers}</div>
  )
}

export default Github

export const githubInfoLoader = async ()=> {
const response = await fetch('https://api.github.com/users/srishtish24')
return response.json()

}