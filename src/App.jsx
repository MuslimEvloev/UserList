import NewUser from "./components/newUser";
import "./App.css";
import UserList from "./components/UserList";
import { useState, useEffect } from "react";
import MySelect from "./components/MySelect";

export default function App() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [load, setLoad] = useState(false);
  const [selectSort, setSelectSort] = useState([]);
  useEffect(() => {
    fetchRequest();
  }, []);

  function removeUser(user) {
    setUsers(users.filter((us) => us.id !== user.id));
  }

  async function fetchRequest() {
    setLoad(true);
    setError(null);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) {
        throw new Error(`Ошибка ${res.status} `);
      }
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoad(false);
    }
  }

  function createUser(newUser) {
    const name = newUser.name.trim();
    const email = newUser.email.trim();

    // Проверка пустых полей
    if (!name || !email) {
      alert("Заполните все поля");
      return;
    }

    setUsers([...users, newUser]);
  }

  const usersSort = (sort) => {
    setSelectSort(sort);
    setUsers([...users].sort((a, b) => a[sort].localeCompare(b[sort])));

    console.log(sort);
  };
  return (
    <>
      <NewUser createUser={createUser} />

      <button onClick={fetchRequest}> Reload</button>
      <div>
        <MySelect
          value={selectSort}
          defaultValue={"Сортировка"}
          onChange={usersSort}
          options={[
            { value: "name", name: "По имени" },
            { value: "email", name: "По почте" },
          ]}
        />
      </div>
      <UserList
        users={users}
        load={load}
        error={error}
        removeUser={removeUser}
        fetchRequest={fetchRequest}
      />
    </>
  );
}
