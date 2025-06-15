import React from 'react'
import {useState,useEffect} from 'react'
import appwriteService from '../appwrite/config'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'
function Post() {
  
    const [post, setPost] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()

    const userData =  useSelector((state)=> state.auth.userData);

    const isAuthor = userData && post ? post.userId === userData.$id : false

    useEffect(()=>{
        appwriteService.getPost(slug)
        .then((post)=>{
            if(post){
                setPost(post)
            }else{
                navigate('/')
            }
        })
    } ,[slug, navigate])

    const deletePost = ()=>{
        appwriteService.deletePost(post.$id).then(
            (status) => {
                if(status){
                    appwriteService.deleteFile(post.featuredImage);
                    navigate('/');
                }
            }
        )
    }
    return (
        <div>Post</div>
    )
}

export default Post