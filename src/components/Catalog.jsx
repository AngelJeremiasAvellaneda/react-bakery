import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";

function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Obtener productos desde Firestore
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const productsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productsData);
        setLoading(false);
      } catch (error) {
        console.error("Error al obtener productos:", error);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p className="text-center text-gray-500 mt-10">Cargando productos...</p>;
  }

  return (
    <div className="container mx-auto my-8 px-4">
      <h2 className="text-3xl font-bold mb-8 text-rose-600 text-center">Catálogo de Productos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-pink-50 rounded-2xl shadow-lg overflow-hidden flex flex-col hover:scale-105 transition hover:contrast-125"
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-52 object-cover group-hover:-rotate-12 transition-transform"
            />
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-semibold text-rose-700 mb-2">{product.name}</h3>
              <p className="text-gray-700 text-sm mb-4 flex-grow">{product.description}</p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-lg font-bold text-yellow-600">${product.price}</span>
                <button className="bg-yellow-300 hover:bg-yellow-200 transition-colors px-4 py-2 rounded-md font-medium shadow">
                  Agregar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalog;
