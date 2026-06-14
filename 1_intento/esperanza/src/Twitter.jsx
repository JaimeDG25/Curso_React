import './App.css'
import { useState } from 'react'
export function Twitter({children='Miguel antonio',username='unknown', name, initialIsFollowing}){
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing)
    const condicion= isFollowing ? 'siguiendo': 'seguir'
    const coloreado= isFollowing ? 'tw-followCard-button is-following' : 'tw-followCard-button'
    const handleClick = () => {
        setIsFollowing(!isFollowing)
    }
    
    console.log(isFollowing)
    return(
        <article className='tw-followCard'>
            <header className='tw-followCard-header'>
                <img 
                className='tw-followCard-avatar' 
                src={`https://unavatar.io/${username}`} alt="" />
                <div className='tw-followCard-info'>
                    <strong>{name}</strong>
                    <strong>{children}</strong>
                    <span className='tw-followCard-infoUserName'>@{username}</span>
                </div>
            </header>

            <aside>
                <button className={coloreado} onClick={handleClick} >
                    {condicion}
                </button>
            </aside>
        </article>
    )
}