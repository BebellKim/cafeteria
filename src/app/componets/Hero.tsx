import "./Hero.css"
export default function Hero() {
    return(
        <section className="hero-section">
            <div className="hero-text"> 
                <h1 className="hero-title">BEM-VINDO ao</h1>
                <h2 className="hero-subtitle">Grain d’Or</h2>
                <h2 className="hero-phrase">a arte do café em sua forma mais nobre.</h2>
                <p className="hero-description">Café Grain d’Or é um espaço dedicado a exaltar a arte do café. Cada xícara é preparada com primor, combinando aromas sublimes, sabores inigualáveis e proporcionando uma experiência exclusiva de excelência e prazer apurado.</p>
            </div>
            <div  className="hero-image">
            </div>
        </section>
    )
}