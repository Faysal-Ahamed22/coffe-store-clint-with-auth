import { Link, useLoaderData } from 'react-router-dom';
import { useMemo, useState } from 'react';
import CoffeCard from './Components/CoffeCard';
import './App.css';
import { useContext } from 'react';
import { AuthContext } from './authprovider/AuthContext';


function App() {
  const { user } = useContext(AuthContext);
  const coffes = useLoaderData();
  const [coffeeItems, setCoffeeItems] = useState(coffes);

  const stats = useMemo(
    () => [
      { label: 'Available Coffees', value: coffeeItems.length },
      { label: 'Featured Roasts', value: Math.min(6, coffeeItems.length) },
      { label: 'Origin Sources', value: new Set(coffeeItems.map((c) => c?.supplier)).size },
    ],
    [coffeeItems]
  );

  const handleDeleteCoffee = (id) => {
    setCoffeeItems((currentCoffes) => currentCoffes.filter((coffe) => coffe._id !== id));
  };

  return (
    <section className="space-y-10">
      <div className="hero-card relative overflow-hidden rounded-3xl border border-amber-200/60 p-8 md:p-12">
        <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-amber-300/25 blur-2xl" />
        <div className="absolute -bottom-16 left-12 h-52 w-52 rounded-full bg-orange-400/20 blur-3xl" />

        <div className="relative max-w-3xl space-y-4">
          <p className="inline-flex rounded-full bg-amber-100 px-4 py-1 text-sm font-semibold text-amber-900">
            Brew Better Moments
          </p>
          <h1 className="text-4xl font-black leading-tight text-amber-950 md:text-5xl">
            Hot, Cold, Bold: discover your next favorite coffee.
          </h1>
          <p className="max-w-2xl text-base text-amber-900/80 md:text-lg">
            Explore handcrafted blends, keep your catalog fresh, and manage every cup from one smooth dashboard.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {user && (
              <Link to="/addCoffee" className="btn btn-warning rounded-full px-6 text-black">
                Add New Coffee
              </Link>
            )}
            <a href="#coffee-grid" className="btn btn-outline rounded-full px-6 text-amber-900">
              Browse Collection
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((item) => (
          <article key={item.label} className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
            <p className="text-sm font-medium text-base-content/60">{item.label}</p>
            <p className="mt-2 text-3xl font-extrabold text-amber-700">{item.value}</p>
          </article>
        ))}
      </div>

      <div id="coffee-grid" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-base-content">Coffee Collection</h2>
          <span className="badge badge-warning py-3 text-black">{coffeeItems.length} items</span>
        </div>

        {coffeeItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 p-8 text-center">
            <p className="text-lg font-semibold">No coffees available right now.</p>
            <p className="mt-2 text-base-content/60">Add a new one to start building your collection.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coffeeItems.map((coffe) => (
              <CoffeCard key={coffe._id} {...coffe} onDelete={handleDeleteCoffee} canManage={Boolean(user)}></CoffeCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default App;
