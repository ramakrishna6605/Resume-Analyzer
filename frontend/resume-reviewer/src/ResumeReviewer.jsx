import { useState } from "react";
export function Resume_Reviewer(){
    let [resumeText,setResumeText]=useState("")
    let [feedback,setFeedback]=useState("")
    let [loading,setLoading]=useState(false)
    let [error,setError]=useState("")


    let handleSubmit=async()=>{
        if (!resumeText.trim()){
            setError("please enter resume text")
            return;}
        setLoading(true);
        setError("");
        setFeedback("");
    
        try{
            let res=await fetch("http://127.0.0.1:8000/api/review-resume/",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({resume_text:resumeText})
            })
            let data=await res.json();
            if (!res.ok)throw new Error(data.error);
            setFeedback(data.feedback)

            }catch (err){
                setError(err.message || "Something went wrong");
            }finally{
                setLoading(false);
            }
        }
        return (
            <div className="textarea">
                <h2>AI Resume Reviewer</h2>
                <textarea
                rows={10}
                cols={80}
                placeholder="Paste Your Rseume Here.."
                value={resumeText}
                onChange={(e)=>setResumeText(e.target.value)}/>
                <br></br>
                <button onClick={handleSubmit}disabled={loading}>
                    {loading ? "Reviewing...":"Submit"}
                </button>
                {error && <p className="error">{error}</p>}
                {feedback &&(
                    <>
                    <h3>AI Feedback</h3>
                    <pre >{feedback} </pre>
                    </>
                )}
            </div>
        )
    }