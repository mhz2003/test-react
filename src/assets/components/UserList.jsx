import UserItem from "./UserItem";

function UserList() {
  const users = [
    { id: 1, name: "علی", age: 25, city: "تهران" },
    { id: 2, name: "سارا", age: 30, city: "شیراز" },
    { id: 3, name: "رضا", age: 22, city: "مشهد" },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 mt-10">
      <h2 className="text-3xl font-bold mb-8 text-right text-gray-800">لیست کاربران</h2> {/* text-right اضافه شد */}
      
      <div className="flex flex-wrap justify-center gap-8"> 
        {users.map((user) => (
          <UserItem 
            key={user.id} 
            name={user.name} 
            age={user.age} 
            city={user.city} 
          />
        ))}
      </div>
    </div>
  );
}

export default UserList;
