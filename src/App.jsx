function App() {
  const name = 'Aleksandra';

  return (
    <div className="card">
      <h1 style={{ color: '#4a90e2' }}>Привет, {name}!</h1>
      <h2>Junior Developer</h2>
      <p>
        Разрабатываю веб-приложения на React и Django. 
        Сейчас работаю над системой учета для пиццерии. 🍕
      </p>
      <blockquote>"<Код — это поэзия, которую понимает машина>."</blockquote>
    </div>
  );
}

export default App;