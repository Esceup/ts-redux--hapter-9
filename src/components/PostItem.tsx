import type { FC } from "react"
import type { IPost } from "../models/IPost"

interface PostItemProps {
    post: IPost,
    update: (post: IPost) => void,
    remove: (post: IPost) => void,
}


const PostItem: FC<PostItemProps> = ({ post, update, remove }) => {

    const handleRemove = (event: React.MouseEvent) => {
        event.stopPropagation()
        remove(post)
    }
    const updatePost = () => {
        const title = prompt() || ''
        update({...post, title})
    }

    return (
        <li onClick={updatePost} style={{ border: '1px solid green', marginBottom: '10px'}} 
            key={post.id}>{post.id}. {post.title}
            <button onClick={handleRemove}>delete</button>
        </li>
    )
}

export default PostItem