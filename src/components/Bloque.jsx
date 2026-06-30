import imagen from '../assets/perro.jpg';

function Bloque() {
    return (
        <div>
            <h1 className="subtitulo">Perrito</h1>
            <p className="parrafo">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quae, cupiditate.</p>
            <img className='imagen' src={imagen} alt="" />
        </div>
    )
}

export default Bloque