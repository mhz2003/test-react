function UserItem({ name, age, city }) {
  return (
    <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow w-72 text-right"> {/* text-right اضافه شد */}
      <h3 className="text-xl font-bold text-blue-800">{name}</h3>
      {/* کلاس‌های text-gray-600 و text-gray-500 italic قبلاً جهت راست‌چین بودن رو در نظر می‌گرفتن، ولی text-right اطمینان بیشتری میده */}
      <p className="text-gray-600">سن: {age} سال</p> 
      <p className="text-gray-500 italic">شهر: {city}</p>
    </div>
  );
}

export default UserItem;
