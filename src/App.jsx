import { useState, useEffect, useRef } from 'react'
import ProductList from './components/ProductList' // The "Dumb" Presenter
import './App.css'

// Global closure for in-memory caching
const magicalCache = {};

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [lastRestock, setLastRestock] = useState(null)
  
  // Use a Ref to track the current "version" of the fetch (Closure pattern)
  const fetchRequestId = useRef(0);

  useEffect(() => {
    const controller = new AbortController();
    
    const fetchGoods = async () => {
      setLoading(true);
      const currentId = ++fetchRequestId.current;

      // 1. Check Caching
      if (magicalCache['all_products']) {
        setProducts(magicalCache['all_products']);
        setLoading(false);
        return;
      }

      try {
        // 2. Async Fetch with Promise/Await
        const response = await fetch('https://dummyjson.com/products?limit=12', {
          signal: controller.signal
        });
        const data = await response.json();

        // 3. Handle Race Conditions & Stale State
        // Only update if this request is still the most recent one
        if (currentId === fetchRequestId.current) {
          magicalCache['all_products'] = data.products;
          setProducts(data.products);
          setLastRestock(new Date().toLocaleTimeString());
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error("The owl lost the message:", err);
        }
      } finally {
        if (currentId === fetchRequestId.current) {
          setLoading(false);
        }
      }
    };

    fetchGoods();

    // Cleanup to prevent memory leaks/race conditions on unmount
    return () => controller.abort();
  }, []);

  return (
    <div className="apothecary-wrapper">
      <header className="wand-header">
        <h1 className="cinzel-font">Diagon Alley Apothecary</h1>
        {lastRestock && <p className="restock-tag">Last Restocked: {lastRestock}</p>}
      </header>

      {loading ? (
        <div className="skeleton-grid">
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton-card" />)}
        </div>
      ) : (
        <ProductList products={products} />
      )}
      
      <footer className="read-the-docs">
        Managed by the Ministry of React Magic
      </footer>
    </div>
  )
}

export default App