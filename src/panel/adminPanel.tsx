import {useState, useEffect} from 'react';

import {api} from '../../services/_api';

import type {jobs} from './jobsInterface';

import './adminPanel.css';

export function AdminPanel(){
    const [jobsList, setJobsList] = useState<jobs[]>([]);
    const [newItem, setNewItem] = useState({
        title: '',
        description: '',
        salary: 0,
        isActive: true,
        base64Image: '',
    });
    const [addJobScreen, setAddJobScreen] = useState(false);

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

    const handleAddJob = async () => {
        try{
            const response = await api.post('/Jobs', newItem);

            if(response.status === 201 || response.status === 200 || response.status === 204){
                await fetchJobs();
                setNewItem(
                    {
                    title: '',
                    description: '',
                    salary: 0,
                    isActive: true,
                    base64Image: '',
                    }
                );
            }
        }catch(error){
            alert(error);
        }
    }

    const handleImageAdd = (e: React.ChangeEvent<HTMLInputElement>)=>{
        const file = e.target.files?.[0];

        if(file && file.size <= 2 * 1024 * 1024){
            const reader = new FileReader();

            reader.onloadend = () => {
                setNewItem({...newItem, base64Image: reader.result as string});
            }

            reader.readAsDataURL(file);
        }else{
            alert('file can`t be bigger than 2 mb')
        }
    }

    const handleUpdateJobs = async (id: number, updatedJob:object) => {
        try
            {const response = await api.put(`/Jobs/${id}`, updatedJob);

            if(response.status === 201 || response.status === 200 || response.status === 204){
                await fetchJobs();
            }
        }catch(error){
            alert(error);
        }
    }

    const isItEmpty = 
                    newItem.title === '' &&
                    newItem.description === '' &&
                    newItem.salary === 0 &&
                    newItem.isActive === true &&
                    newItem.base64Image === '';


    const handleDeleteJob = async (id: number) => {
        try{
            const response = await api.delete(`/Jobs/${id}`);

            if(response.status === 200 || response.status === 201 || response.status === 204){
                await fetchJobs();
            }
        }catch(error){
            alert(error);
        }
    }

    return(
        <div
            className='admin-panel-main'
        >
            <button
                onClick={()=>{
                    setAddJobScreen(true);
                }}
            >
                Add new Job?
            </button>
            {addJobScreen &&
                <div
                    
                >
                <div
                    style={{
                        marginBottom: '100px'
                    }}
                >
                    <div>
                        <p>add image</p>
                        <input 
                            type="file" 
                            accept="image/*"
                            onChange={handleImageAdd}
                        />
                    </div>
                    <div>
                        <input
                            type="text"
                            onChange = {(e)=>setNewItem({...newItem, title: e.target.value})}
                            style={{width: '300px'}}
                            placeholder="enter title of job"
                        />
                        <input
                            type="text"
                            onChange = {(e)=>setNewItem({...newItem, description: e.target.value})}
                            style={{width: '300px'}}
                            placeholder="enter description of job"
                        />
                        <input
                            type="text"
                            onChange = {(e)=>setNewItem({...newItem, salary: Number(e.target.value)})}
                            style={{width: '300px'}}
                            placeholder="enter salary of job"
                        />
                    </div>
                </div>
                <button
                    onClick={async ()=>{
                        await handleAddJob();
                        setAddJobScreen(false);
                    }}
                >
                    Add Job Announcement
                </button>
                </div>
            }
            {jobsList.map((item, index)=>(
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
                            <input
                                defaultValue={item.title}
                                onChange={(text)=>{
                                    setNewItem({...item, title: text.target.value});
                                }}
                            />
                        </h3>
                        <button
                            onClick={()=>{
                                const which = isItEmpty ? item : newItem;
                                const fullUpdatedData = {...which, title: which.title}
                                handleUpdateJobs(item.id, fullUpdatedData);
                            }}
                        >
                            update title
                        </button>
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
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}
                            >
                                <input 
                                    type="file" 
                                    accept="image/*"
                                    onChange={handleImageAdd}
                                />
                                <button
                                    onClick={()=>{
                                        const fullUpdatedData = {...item, base64Image: newItem.base64Image}
                                        handleUpdateJobs(item.id, fullUpdatedData);
                                    }}
                                >
                                    update image
                                </button>
                            </div>
                        </div>
                        <div>
                            <input
                                defaultValue={item.description}
                                onChange={(text)=>{
                                    setNewItem({...item, description: text.target.value});
                                }}
                            />
                            <button
                                onClick={()=>{
                                    const which = isItEmpty ? item : newItem;
                                    const fullUpdatedData = {...which, description: which.description}
                                    handleUpdateJobs(item.id, fullUpdatedData);
                                }}
                            >
                                update description
                            </button>
                            <input
                                defaultValue={item.salary}
                                onChange={(text)=>{
                                    setNewItem({...item, salary: Number(text.target.value)});
                                }}
                            />
                            <button
                                onClick={()=>{
                                    const which = isItEmpty ? item : newItem;
                                    const fullUpdatedData = {...which, salary: which.salary}
                                    handleUpdateJobs(item.id, fullUpdatedData);
                                }}
                            >
                                update salary
                            </button>
                        </div>
                        <div>
                            <button
                                onClick={async ()=>{
                                    await handleDeleteJob(item.id);
                                }}
                            >
                                delete this job announcement
                            </button>
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}
                            >
                                <button
                                    onClick={async()=>{
                                        await handleUpdateJobs(item.id, {...item, isActive: !item.isActive});
                                    }}
                                    style={{
                                        backgroundColor: item.isActive ? 'green' : 'red'
                                    }}
                                >
                                    it's {item.isActive ? 'on list' : 'unlisted'}
                                </button>
                                <p>you can activate it again</p>
                            </div>
                            <p>--------------------------------------</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}