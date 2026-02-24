import { useState, useEffect } from 'react';

import {api} from '../../services/_api';

import type {jobs} from '../panel/jobsInterface';

import './jobs.css';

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
        <div className="jobs-container">
            {jobsList
                .filter(item=>item.isActive === true)
                .map((item, index)=>(
                <div
                    key = {index}
                    className="job-card"
                >
                    <hr className="job-divider" />
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <h3 className="job-title">
                            {item.title}
                        </h3>
                        
                    </div>
                    <div className="job-image-container">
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
                    </div>
                    <div className="job-description">
                        <p>{item.description}</p>
                        {item.salary && <p className="job-salary">${item.salary}/M</p>}
                    </div>
                    <div className="job-actions">
                        <input type="file" accept=".pdf" onChange={handlePdfUpload} />
                        <p>{`upload your pdf and`} </p>
                        <button>
                            {`apply!`}
                        </button>
                    </div>
                    <hr className="job-divider" />
                </div>
            ))}
        </div>
    );
}