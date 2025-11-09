import { Component } from "react"
import { TailSpin } from "react-loader-spinner"
import "./index.css"

class BlogItemDetails extends Component{
    state={blogData:{},isLoading:true}

    componentDidMount(){
        this.getBlogItemData()
    }

    getBlogItemData=async()=>{
        const {id}=this.props
        const response=await fetch(`https://apis.ccbp.in/blogs/${id}`)
        const data=await response.json()
        const updatedData={
            title:data.title,
            imageUrl:data.image_url,
            avatarUrl:data.avatar_url,
            content:data.content,
            author:data.author
        }
        this.setState({blogData:updatedData,isLoading:false})
    }

    renderBlogItemDetails=()=>{
        const {blogData}=this.state
        const {title,imageUrl,avatarUrl,content,author}=blogData
        return(
            <div className="blog-info">
                <h1 className="blog-details-title">{title}</h1>
                <div className="author-details">
                    <img className="author-image" src={avatarUrl} alt="author"/>
                    <p className="details-author-name">{author}</p>
                </div>
                <img className="blog-image" src={imageUrl} alt="blog"/>
                <p className="blog-content">{content}</p>
            </div>
        )
    }

    render(){
        const{isLoading}=this.state
        return(
            <div className="blog-container">
                {isLoading ? <TailSpin color="#0b69ff" height={50} width={50}/>:(
                    this.renderBlogItemDetails()
                )}
            </div>
        )
    }
}

export default BlogItemDetails