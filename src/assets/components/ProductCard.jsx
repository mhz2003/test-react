const ProductCard = ({ name, price, description, image }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
      
      {/* نمایش عکس واقعی محصول */}
      <div className="w-full h-48 mb-4 overflow-hidden rounded-xl">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover"
        />
      </div>
      
      <h2 className="text-lg font-bold text-gray-800">{name}</h2>
      <p className="text-gray-500 text-sm mt-2 mb-4">{description}</p>
      
      <div className="flex justify-between items-center border-t pt-4">
        <span className="text-blue-600 font-bold">{price} تومان</span>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition">
          افزودن
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
