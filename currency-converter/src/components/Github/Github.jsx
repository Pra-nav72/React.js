import { useEffect, useState } from 'react'

function Github() {
    const [data, setData] = useState(null)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        fetch('https://api.github.com/users/Pra-nav72', { signal: controller.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`GitHub request failed: ${response.status}`)
                }
                return response.json()
            })
            .then(setData)
            .catch((requestError) => {
                if (requestError.name !== 'AbortError') {
                    setError('Unable to load GitHub profile.')
                }
            })

        return () => controller.abort()
    }, [])
    
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
        {error ? error : data ? (
            <>
                Github followers: {data.followers}
                <img src={data.avatar_url} alt="GitHub profile" width={300} className='mx-auto my-2'/>
                <div className=' flex flex-wrap mx-5 justify-center items-center'>
                    <p className='mx-3 text-purple-400'>{data.login} : </p>
                    <p><u><i>{data.bio}</i></u></p>
                </div>
            </>
        ) : 'Loading GitHub profile...'}
    </div>
  )
}

export default Github