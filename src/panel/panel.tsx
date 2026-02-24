import { useState} from 'react';
import {useNavigate} from 'react-router-dom';

import {api} from '../../services/_api';

export function Panel(){
    const navigate = useNavigate();

    const [isVisible, setIsVisible] = useState(true);
    const [inputCode, setInputCode] = useState("");

    const handleSendCode = async () => {
        try{
            const response = await api.post('/Auth/send-code');
            if(response.status === 200 || response.status === 204){
                setIsVisible(!isVisible);
            }
        }
        catch(error){
            alert(error);
        }
    }

    const handleVerify = async () => {
        try{
            const response = await api.post('/Auth/verify', `"${inputCode}"`, {
                headers: {'Content-Type' : 'application/json'}
            });

            if(response.data === true){
                navigate('/AdminPanel');
            }
        }
        catch(error){
            alert(error);
        }
    }

    return(
        <div className="panel">
            <button
                style={{display: isVisible ? 'flex' : 'none'}}
                onClick={async ()=>{
                    await handleSendCode();
                }}
            >
                send me a code to my mail
            </button>
            <div
                style={{display: isVisible ? 'none' : 'flex'}}
            >
                <input
                    type="text"
                    value={inputCode}
                    onChange = {(e)=>setInputCode(e.target.value)}
                    style={{width: '300px'}}
                    placeholder="enter the value at your mail, you have 3 minutes"
                />
                <button
                    onClick={async ()=>{
                        await handleVerify();
                    }}
                >
                    Try to login
                </button>
            </div>
        </div>
    );
}