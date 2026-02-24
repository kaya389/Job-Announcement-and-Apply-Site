import { useState} from 'react';
import {useNavigate} from 'react-router-dom';

import {api} from '../../services/_api';

import './panel.css';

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
            {isVisible ? (
                <div className="panel-form">
                    <h2>Admin Access</h2>
                    <p className="panel-description">Request a verification code to your email</p>
                    <button
                        onClick={async ()=>{
                            await handleSendCode();
                        }}
                    >
                        Send me a code to my mail
                    </button>
                </div>
            ) : (
                <div className="panel-form">
                    <h2>Verify Code</h2>
                    <p className="panel-description">Enter the code we sent to your mail (3 minute limit)</p>
                    <input
                        type="text"
                        value={inputCode}
                        onChange = {(e)=>setInputCode(e.target.value)}
                        placeholder="Enter verification code"
                    />
                    <button
                        onClick={async ()=>{
                            await handleVerify();
                        }}
                    >
                        Try to Login
                    </button>
                </div>
            )}
        </div>
    );
}