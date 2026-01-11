
import { useState } from 'react';
import { postAPI } from '../services/PostServices';
import PostItem from './PostItem';
import type { IPost } from '../models/IPost';


const PostContainer = ( ) => {

    const [limit, useLimit] = useState(0)
    const {data: posts, error, isLoading} = postAPI.useFetchAllPostsQuery(limit)
    const [createPost, {}] = postAPI.useCreatePostMutation()
    const [updatePost, {}] = postAPI.useUpdatePostMutation()
    const [removePost, {}] = postAPI.useDeletePostMutation()


    const refetchPosts = () => {
        useLimit(limit + 10)
    }

    const handleCreate = async () => {
        const title = prompt()
        await createPost({title, body: title} as IPost)  
    }

    const handleUpdate = (post: IPost) => {
        updatePost(post)
    }
    const handleRemove = (post: IPost) => {
        removePost(post)
    }

    return (
            <div>
                <button onClick={() => handleCreate()}>Добавить пост</button>
                <button onClick={() => refetchPosts()}>{limit == 0  ? 'Загрузить посты' : 'Загрузить еще постов'}</button>
                {isLoading && <h1>Загрузка...</h1>}
                {error && <h1>Произошла ошибка при загрузке</h1>}
                {posts?.map(post => 
                    <PostItem update={handleUpdate} remove={handleRemove} post={post}/>
                )}
            </div>
    )
}

export default PostContainer