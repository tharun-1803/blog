import {TailSpin} from "react-loader-spinner"
import { Component } from "react"
import BlogItem from "../BlogItem"
import "./index.css"

class BlogsList extends Component {
    state = { blogsData: [],isLoading:true }

    componentDidMount() {
        this.getBlogsList()
    }

    getBlogsList = async () => {
        const response = await fetch("https://apis.ccbp.in/blogs")
        const data = await response.json()
        const updatedData = data.map(eachItem => ({
            id: eachItem.id,
            title: eachItem.title,
            imageUrl: eachItem.image_url,
            avatarUrl: eachItem.avatar_url,
            author: eachItem.author,
            topic: eachItem.topic
        }))
        this.setState({blogsData: updatedData,isLoading:false})
    }

    render() {
        const {blogsData,isLoading} = this.state
        return (
            <div className="home-container">
                <h1>Blogs</h1>
                {isLoading ? <TailSpin color="#0b69ff" height={50} width={50}/>:(
                    blogsData.map(eachItem => <BlogItem blogData={eachItem} key={eachItem.id}/>
                    )
                )}
            </div>
        )
    }
}

export default BlogsList