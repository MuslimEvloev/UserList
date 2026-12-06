import { useState } from "react";
export default function NewUser({ createUser }) {
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
  });

  function addNewUser(e) {
    e.preventDefault();

    const addNewUs = {
      ...newUser,
      id: crypto.randomUUID(),
    };

    createUser(addNewUs);

    setNewUser({ name: "", email: "" });
  }

  return (
    <>
      <div className="newUser-containr">
        <input
          type="text"
          placeholder="Введите имя"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Введите почту"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
        />
        <button className="fetch-button" onClick={addNewUser}>
          {" "}
          Добавить пользователя
        </button>
      </div>
    </>
  );
}
