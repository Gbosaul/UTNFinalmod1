function Footer() {
    return(
        <footer>
        <div className="f-home">
        <ul>
          <li>
            <a href="#home"
              ><img className="logo-footer" src="/assets/logo-gbosaul-black.png" alt=""
            /></a>
          </li>
          <li><a href="./index">Home</a></li>
          <li><a href="./contacto">Contacto</a></li>
          <li><a href="./fotografia">Fotografía</a></li>
        </ul>
      </div>

      <div className="f-sitemap">
        <h3>Proyectos</h3>
        <ul>
          <li><a href="#site">Algazar</a></li>
          <li><a href="#site">Diset</a></li>
          <li><a href="#site">Febo</a></li>
          <li><a href="#site">Manzana de las Luces</a></li>
          <li><a href="#site">Maquina del tiempo</a></li>
          <li><a href="#site">Oveja Black</a></li>
          <li><a href="#site">Pizza Gigante</a></li>
          <li><a href="#site">Rulo3D</a></li>
        </ul>
      </div>

      <div className="f-social">
        <h3>Redes Sociales</h3>
        <ul>
          <li>
            <a href="https://www.behance.net/gbosaul"><img src="/assets/icon-behance-03.svg" alt="" /></a>
          </li>
          <li>
            <a href=""><img src="/assets/icon-ig-02.svg" alt="" /></a>
          </li>
          <li>
            <a href=""><img src="/assets/icon-Linkedin-01.svg" alt="" /></a>
          </li>
        </ul>
      </div>

      <div className="f-curriculum">
        <a className="button-1" href="">Ver mi curriculum</a>
      </div>
    </footer>
    )
}

export default Footer