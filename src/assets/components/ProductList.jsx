import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    { 
      id: 1, 
      name: "لپ‌تاپ", 
      price: "130,000,000", 
      description: "لپ‌تاپ گیمینگ قدرتمند",
      image: "https://divar.news/wp-content/uploads/2022/06/Cover-Template-4-Recovered.jpg" 
    },
    { 
      id: 2, 
      name: "موبایل", 
      price: "75,000,000", 
      description: "گوشی هوشمند با دوربین عالی",
      image: "https://file.tesmino.ir/images/2023/12/images_1703032675_65823763ae239.jpg" 
    },
    { 
      id: 3, 
      name: "هدفون", 
      price: "50,000,000", 
      description: "هدفون بی‌سیم بلوتوثی",
      image: "https://cdn01.daraje.com/2022/06/Best-Gaming-Headsets-PC-PS4-Xbox-19.jpg" 
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-10 text-center">فروشگاه آنلاین ما</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((item) => (
          <ProductCard 
            key={item.id} 
            name={item.name} 
            price={item.price} 
            description={item.description} 
            image={item.image} // حتماً این خط را اضافه کن
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
