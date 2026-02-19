import { useState, useEffect } from "react";
import { QRCodeSVG } from 'qrcode.react';


export default function QRCodeGenerator(){
    const [url, setUrl] = useState('')
    const [inputText, setInputText] = useState('')

    const generateQR = () => {
        setUrl(inputText)
        setInputText('')
    }

    return(
        <div className = "container">
            <div className = "generate">
                <input onChange = {(t) => setInputText(t.target.value)} type="text" value = {inputText} placeholder="Enter url..."></input>
                <button onClick={generateQR}>Generate</button>
            </div>
            {
            url != '' ?  <QRCodeSVG value = {url} bgColor="white" className = "qrcode"></QRCodeSVG> : null
            }
        </div>
    )
}