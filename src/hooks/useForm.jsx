import { useState } from 'react';

export const useForm = (initialState) => {
    
    const [values, setValues] = useState(initialState);
    
    const [status, setStatus] = useState(null); 

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({
            ...values,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        try {
            
            const response = await fetch("https://formspree.io/f/mldqlboj", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(values)
            });

            if (response.ok) {
                setStatus("success");
                setValues(initialState); 
             }
            
        } catch (error) {
            console.log(error);
            setStatus("error");
        }
    };

    return { values, handleChange, handleSubmit, status };
};