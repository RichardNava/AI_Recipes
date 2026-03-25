import { useEffect, useMemo, useState } from 'react';
import './App.css';

const storeKey = 'recipe-catalog-cache';
const calendarKey = 'recipe-calendar-cache';

const getMonthDays = () => Array.from({ length: 30 }, (_, i) => i + 1);

function App() {
  const [recipes, setRecipes] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [formData, setFormData] = useState({ title: '', ingredients: '', instructions: '' });
  const [calendar, setCalendar] = useState({});

  useEffect(() => {
    const local = JSON.parse(localStorage.getItem(storeKey) || 'null');

    fetch('http://localhost:3000/api/recipes')
      .then((res) => {
        if (!res.ok) {
          throw new Error('API request failed');
        }
        return res.json();
      })
      .then((data) => {
        const apiRecipes = Array.isArray(data) ? data : [];
        const savedRecipes = Array.isArray(local) ? local : [];
        const merged = [
          ...savedRecipes.filter((item) => !apiRecipes.some((apiItem) => apiItem.id === item.id)),
          ...apiRecipes,
        ];
        setRecipes(merged);
        localStorage.setItem(storeKey, JSON.stringify(merged));
      })
      .catch((err) => {
        console.warn('No se pudo obtener la API, se usa cache local', err);
        setRecipes(Array.isArray(local) ? local : []);
      });

    const savedCalendar = JSON.parse(localStorage.getItem(calendarKey) || '{}');
    setCalendar(savedCalendar);
  }, []);

  useEffect(() => {
    localStorage.setItem(storeKey, JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem(calendarKey, JSON.stringify(calendar));
  }, [calendar]);

  const addRecipe = (event) => {
    event.preventDefault();
    const title = formData.title.trim();
    const ingredients = formData.ingredients
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const instructions = formData.instructions.trim();

    if (!title || ingredients.length === 0 || !instructions) {
      alert('Título, ingredientes e instrucciones son obligatorios');
      return;
    }

    const newRecipe = {
      id: Date.now(),
      title,
      ingredients,
      instructions,
      createdAt: new Date().toISOString(),
    };

    setRecipes((prev) => [newRecipe, ...prev]);
    setFormData({ title: '', ingredients: '', instructions: '' });
  };

  const updateCalendar = (day, meal, recipeId) => {
    setCalendar((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [meal]: recipeId || null,
      },
    }));
  };

  const displayedRecipes = useMemo(() => recipes, [recipes]);

  return (
    <div className="app-frame">
      <header className="site-header">
        <div>
          <h1>📖 Libro de Recetas MERN</h1>
          <p>React + Express + cache local (preparando MongoDB)</p>
        </div>
        <nav>
          <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => setViewMode('grid')}>
            Vista Grid
          </button>
          <button className={viewMode === 'table' ? 'active' : ''} onClick={() => setViewMode('table')}>
            Vista Tabla
          </button>
        </nav>
      </header>

      <main className="site-content">
        <section className="card section">
          <h2>1. Catálogo de recetas</h2>
          <p>Recetas obtenidas desde <code>/api/recipes</code>.</p>

          <div className={`catalog ${viewMode}`}>
            {displayedRecipes.length === 0 && <p>No hay recetas cargadas.</p>}

            {viewMode === 'grid' &&
              displayedRecipes.map((recipe) => (
                <article key={recipe.id} className="recipe-card">
                  <h3>{recipe.title}</h3>
                  <small>Creado: {new Date(recipe.createdAt).toLocaleDateString()}</small>
                  <p>
                    <strong>Ingredientes:</strong> {recipe.ingredients?.join(', ')}
                  </p>
                  <p>{recipe.instructions}</p>
                </article>
              ))}

            {viewMode === 'table' && (
              <table className="recipe-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Título</th>
                    <th>Ingredientes</th>
                    <th>Instrucciones</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedRecipes.map((recipe) => (
                    <tr key={recipe.id}>
                      <td>{recipe.id}</td>
                      <td>{recipe.title}</td>
                      <td>{recipe.ingredients?.join(', ')}</td>
                      <td>{recipe.instructions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        <section className="card section">
          <h2>2. Crear receta</h2>
          <form onSubmit={addRecipe} className="recipe-form">
            <label>Título</label>
            <input value={formData.title} onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))} />

            <label>Ingredientes (separados por coma)</label>
            <input
              value={formData.ingredients}
              onChange={(e) => setFormData((p) => ({ ...p, ingredients: e.target.value }))}
            />

            <label>Instrucciones</label>
            <textarea
              value={formData.instructions}
              onChange={(e) => setFormData((p) => ({ ...p, instructions: e.target.value }))}
            />

            <button type="submit">Agregar receta</button>
          </form>
        </section>

        <section className="card section">
          <h2>3. Calendario mensual (desayuno/comida/cena)</h2>
          <div className="calendar">
            {getMonthDays().map((day) => (
              <article className="calendar-day" key={day}>
                <h4>Día {day}</h4>
                {['desayuno', 'comida', 'cena'].map((meal) => (
                  <div key={meal} className="calendar-meal">
                    <label>{meal}</label>
                    <select
                      value={calendar[day]?.[meal] || ''}
                      onChange={(e) => updateCalendar(day, meal, Number(e.target.value) || null)}
                    >
                      <option value="">Seleccionar receta</option>
                      {displayedRecipes.map((recipe) => (
                        <option key={`${day}-${meal}-${recipe.id}`} value={recipe.id}>
                          {recipe.title}
                        </option>
                      ))}
                    </select>
                    <small>
                      {calendar[day]?.[meal]
                        ? displayedRecipes.find((r) => r.id === calendar[day]?.[meal])?.title || 'No encontrada'
                        : 'Sin asignar'}
                    </small>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Arquitectura MERN: MongoDB (futuro) · Express · React · Node.js</p>
      </footer>
    </div>
  );
}

export default App;
