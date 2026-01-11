import './App.css'
import PostContainer from './components/PostContainer'
// import { useEffect } from 'react'

// import { useAppDispatch, useAppSelector } from './hooks/redux'
// import { fetchUsers } from './store/reducers/ActionCreators'

function App() {
  // const dispatch = useAppDispatch()
  // // const {users, isLoadind, error} = useAppSelector(state => state.userReduser)

  // useEffect(() => {
  //   dispatch(fetchUsers)
  // }, [])

  return (
    <>  
    {/* {isLoadind && <h1>Загрузка...</h1>}
    {error && <h1>Повторите загрузку снова</h1>}
     <ul style={{ listStyleType:"none"}}>
       {users.map(item => (
        <li key={item.id}>{item.id}. {item.title} - {item.email}</li>
      ))}
     </ul> */}
     <PostContainer />
    </>
  )
}

export default App
