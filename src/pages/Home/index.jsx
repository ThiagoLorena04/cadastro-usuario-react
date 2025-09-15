import "./style.css";
import React, { useEffect, useState, useRef} from "react"; 
import Trash from "../../assets/Trash.svg"
import api from "../../services/api"


function Home() {
  const [users, setUsers] = useState([]);

  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  async function getUsers(){
    const usersFromApi = await api.get("/usuarios")
    setUsers(usersFromApi.data)
  }

  async function createUsers(){
    await api.post("/usuarios", {
      name: inputName.current.value,
      age: parseInt(inputAge.current.value),
      email: inputEmail.current.value
    })

    getUsers();
  }

  async function deleteUsers(id){
    await api.delete(`/usuarios/?${id}`);

    getUsers();
  }

  useEffect(() => {
    getUsers();
  }, [])

  return (
    <div className="container">
      <form>
        <h1>Cadastro de usuários</h1>
        <input placeholder="Seu nome" type="text" name="nome" ref={inputName}/>
        <input placeholder="Sua idade" type="number" name="idade" ref={inputAge}/>
        <input placeholder="Seu E-mail" type="email" name="email" ref={inputEmail}/>
        <button onClick={createUsers} className="btnCadastrar" type="button">Cadastrar</button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade: <span>{user.age}</span></p>
            <p>E-mail: <span>{user.email}</span></p>
          </div>
          <button onClick={() => deleteUsers(user.id)}>
            <img className="trashImg" src={Trash} alt="Icone de lixeira" width={32}  height={30}/>
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
