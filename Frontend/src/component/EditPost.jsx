import {getPost,updatePost} from "../services/api";
import {useState,useEffect} from "react";
import { useParams,useNavigate } from "react-router-dom";


function EditPost(){
    const {id}=useParams();
    const navigate=useNavigate();
    const [post,setPost]=useState({title:"",content:"",author:""});
    const [error,setError]=useState(null);
    const [submitting,setSubmitting]=useState(false);
    const [loading,setLoading]=useState(false);


   useEffect(() => {
  const loadPost = async () => {
    try {
      setLoading(true);
      const res = await getPost(id);
      setPost(res.data);
    } catch (error) {
      setError("Failed to load Post...");
    } finally {
      setLoading(false);
    }
  };

  loadPost();
}, [id]);


     const handleChange=(e)=>{
            setPost({...post,[e.target.name]:e.target.value});
        }
    
        const handleSubmit=async(e)=>{
            e.preventDefault();
            if(!post.title.trim() || !post.content.trim() || !post.author.trim()){
                setError("All fields are required");
                return
            }  
    
            try{
                setSubmitting(true);
                await updatePost(id,post);
                navigate("/");
            }catch{
                setError("Failed to update post");
            }finally{
                setSubmitting(false);
            }
        }
        if(loading) return <p>Loading Post...</p>

    
    return(
         <div>
            <form onSubmit={handleSubmit}>
                <h2>Create New Post</h2>
                {error && (<p>{error}</p>)}
                <div>
                    <label>Title</label>
                    <input type="text"
                    value={post.title}
                    name="title"
                    placeholder="Enter Post Title"
                    onChange={handleChange} 
                    />
                </div>
                <div>
                    <label>Content</label>
                    <input type="text"
                    value={post.content}
                    name="content"
                    placeholder="Enter Post Content"
                    onChange={handleChange} 
                    />
                </div>
                 <div>
                    <label>Author</label>
                    <input type="text"
                    value={post.author}
                    name="Author"
                    placeholder="Enter Post title"
                    onChange={handleChange} 
                    />
                </div>
                    <button type="submit">
                        {submitting ? "Updating...": "Update Post"}

                    </button>
                    <button onClick={()=>navigate("/")}>Cancel</button>
                 
            </form>
        </div>
    )
}

export default EditPost;