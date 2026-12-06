function UserList({ removeUser, users, load, error }) {
  return (
    <div>
      <ul>
        {load ? (
          "Загрузка пользвателей..."
        ) : error ? (
          `${error}`
        ) : users.length !== 0 ? (
          users.map((user) => {
            return (
              <li className="user-item" key={user.id}>
                name:{user.name} <br /> email:{user.email}
                <button onClick={() => removeUser(user)}>Remove</button>
              </li>
            );
          })
        ) : (
          <div className="no-user_container">No Users</div>
        )}
      </ul>
    </div>
  );
}

export default UserList;
