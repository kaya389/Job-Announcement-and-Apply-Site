import { useState, useEffect } from 'react';

import {api} from '../../services/_api';

import type {jobs} from '../panel/jobsInterface';

export function Jobs(){
    const [jobsList, setJobsList] = useState<jobs[]>([]);

    const fetchJobs = async () => {
        try{
            const response = await api.get('/Jobs');
            setJobsList(response.data);

        }catch(error){
            alert(error);
        }
    }

    useEffect(()=>{
        fetchJobs();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        
        if (file && file.type === "application/pdf") {
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64Pdf = reader.result as string;
                
                try {
                    // Backend'e PDF'i ve gidecek adresi yolluyoruz
                    await api.post('/Auth/send-pdf', {
                        email: "adigetvkaya@gmail.com",
                        pdfBase64: base64Pdf
                    });
                    alert("PDF başarıyla maile gönderildi!");
                } catch (error) {
                    alert(error);
                }
            };
            reader.readAsDataURL(file);
        } else {
            alert("you didn't chose a pdf file :/");
        }
    };

    return(
        <div>
            {jobsList
                .filter(item=>item.isActive === true)
                .map((item, index)=>(
                <div
                    key = {index}
                >
                    <p>--------------------------------------</p>
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <h3>
                            {item.title}
                        </h3>
                        
                    </div>
                    <div>
                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            <img 
                                className='photo'
                                src={item.base64Image}
                            />
                        </div>
                        <div>
                            <p>{item.description}</p>
                            <p>{item.salary ? `$${item.salary}/M` : ''}</p>
                        </div>
                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'row',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            <input type="file" accept=".pdf" onChange={handlePdfUpload} />
                            <p>{`<----- upload your pdf and`} </p>
                            <button>
                                {`apply!`}
                            </button>
                            
                        </div>
                        <p>--------------------------------------</p>
                    </div>
                </div>
            ))}
        </div>
    );
}