import { useEffect, useState } from 'react'

function App() {
  const [users, setUsers] = useState(null);
  const [repos,setRepos] = useState (null);
  const [errors,setErrors] = useState(null)
  const [loading,setLoading] = useState(false);



  const fetchUsers = async (username) => {
  const res = await fetch(`https://api.github.com/users/${username}`);
  if (!res.ok) throw new Error('ошибка');
  return res.json();
};
 const fetchRepos = async (username) => {
  const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
  if (!res.ok) throw new Error('ошибка');
  return res.json();
};


useEffect (()=> {
  fetchUsers();
}, []);

  return(
    <div style={{padding: '20px', textAlign: 'center'}}>
      <h1>Поиск пользователя</h1>
      <input
      type='text'
      onChange={(e)=>setUsers(e.target.value)}
      placeholder='Введите пользователя'
      />
      <button onClick={setUsers}>Найти пользователя</button>
      {loading && <p>Загрузка...</p>}
      {errors && <p style={{color: 'red'}}>Ошибка: {errors}</p>}
      {users && (
        <div>
          <h2> {users.username}</h2>
        </div>
      )}
    </div>
  );
}

export default App
