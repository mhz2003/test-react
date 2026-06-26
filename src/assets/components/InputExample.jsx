import { useRef } from "react";

function InputExample() {
  const inputRef = useRef(null);

  const handleClick = () => {
    console.log(inputRef.current.value);
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      <input
        ref={inputRef}
        type="text"
        placeholder="چیزی بنویس..."
        className="border border-gray-300 rounded-lg px-4 py-2 w-64"
      />
      <button
        onClick={handleClick}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        نمایش در کنسول
      </button>
    </div>
  );
}

export default InputExample;
