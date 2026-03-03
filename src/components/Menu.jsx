import './Menu.css';

const Menu = () => {
  return (
    <header className="header">
      <div className="container menu-content">
        <div className="logo">AVATAR<span>EXP</span></div>
        <nav>
          <ul className="nav-criador">
          <div className="nome">Gabriel Oliveira de Sant'anna<span> (Creator)</span></div>
          </ul> 
        </nav>
      </div>
    </header>
  );
};
export default Menu;