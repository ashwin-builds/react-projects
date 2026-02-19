import { useEffect, useState } from "react"

export default function Home(){
    useEffect(() => {
        console.log(JSON.parse(localStorage.getItem('theme')))
        setTheme(JSON.parse(localStorage.getItem('theme')))
        console.log(theme)
    }, [])
    const [theme, setTheme] = useState()

    const handleChangeTheme = () => {
        setTheme(c => c == 'light' ? 'dark' : 'light')
    }


    
    
    

    useEffect(() => {
        localStorage.setItem('theme', JSON.stringify(theme))
    }, [theme])

    return(
        <div className = "container" data-theme = {theme}>
            <p>Hello World</p>
            <button onClick = {handleChangeTheme}>Change Theme</button>
        </div>
    )
}