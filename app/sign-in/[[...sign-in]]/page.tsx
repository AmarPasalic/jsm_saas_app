import { SignIn } from '@clerk/nextjs'

const page = () => {
    return (
        <main className='flex items-center justify-center'>
            <SignIn fallbackRedirectUrl="/"/>
        </main>
    )
}

export default page