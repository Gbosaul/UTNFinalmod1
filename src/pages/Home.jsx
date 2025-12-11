import React from "react";
import Card from "../components/Card";
import { proyectos } from "../utils/cardData";
import { sectionTitleData } from "../utils/sectionTitleData";
import SectionTitle from "../components/SectionTitle";

function Home() {
  const mostrarCard = (id) => {
    const data = proyectos.find((item) => item.id === id);

    return <Card {...data} />;
  };

  const mostrarTitulo = (id) => {
    const data2 = sectionTitleData.find((item) => item.id === id);
    return <SectionTitle {...data2} />;
  };

  return (
    <div id="index">
      <div className="hero-section">
        <img className="hero-back" src="/assets/hero-01.png" alt="" />
        <img className="hero-logo" src="/assets/hero-02.png" alt="" />
      </div>

      {/* <!-- TICKER --> */}

      <div className="tii">
        <div className="marquee">
          <p>
            Diseño UX <span className="maqueerosa">|</span> Diseño UI{" "}
            <span className="maqueerosa">|</span> Branding{" "}
            <span className="maqueerosa">|</span> Fotógrafo{" "}
            <span className="maqueerosa">|</span> Packaging{" "}
            <span className="maqueerosa">|</span> Diseñador Gráfico{" "}
            <span className="maqueerosa">|</span> Desarrollador Web{" "}
            <span className="maqueerosa">|</span> Diseño UX{" "}
            <span className="maqueerosa">|</span> Diseño UI{" "}
            <span className="maqueerosa">|</span> Branding{" "}
            <span className="maqueerosa">|</span> Fotógrafo{" "}
            <span className="maqueerosa">|</span> Packaging{" "}
            <span className="maqueerosa">|</span> Diseñador Gráfico{" "}
            <span className="maqueerosa">|</span> Desarrollador Web{" "}
            <span className="maqueerosa">|</span>
          </p>
          <p>
            Diseño UX <span className="maqueerosa">|</span> Diseño UI{" "}
            <span className="maqueerosa">|</span> Branding{" "}
            <span className="maqueerosa">|</span> Fotógrafo{" "}
            <span className="maqueerosa">|</span> Packaging{" "}
            <span className="maqueerosa">|</span> Diseñador Gráfico{" "}
            <span className="maqueerosa">|</span> Desarrollador Web{" "}
            <span className="maqueerosa">|</span> Diseño UX{" "}
            <span className="maqueerosa">|</span> Diseño UI{" "}
            <span className="maqueerosa">|</span> Branding{" "}
            <span className="maqueerosa">|</span> Fotógrafo{" "}
            <span className="maqueerosa">|</span> Packaging{" "}
            <span className="maqueerosa">|</span> Diseñador Gráfico{" "}
            <span className="maqueerosa">|</span> Desarrollador Web{" "}
            <span className="maqueerosa">|</span> Diseño UX{" "}
            <span className="maqueerosa">|</span> Diseño UI{" "}
            <span className="maqueerosa">|</span> Branding{" "}
            <span className="maqueerosa">|</span> Fotógrafo{" "}
            <span className="maqueerosa">|</span> Packaging{" "}
            <span className="maqueerosa">|</span> Diseñador Gráfico{" "}
            <span className="maqueerosa">|</span> Desarrollador Web{" "}
            <span className="maqueerosa">|</span>
          </p>
        </div>
      </div>
      {/* <!-- TICKER --> */}

      <div className="wrapper-sobremi">
        <h1>SOBRE MI</h1>
        <div className="wrapper-description">
          <p>
            Soy Gabriel Saúl. Fotógrafo, Licenciado en Diseño Gráfico y
            diplomado en Diseño UX/UI Me gusta fusionar la creatividad con la
            funcionalidad, siempre busco los mejores ángulos dentro de cada
            proyecto. Tengo pasión por los colores vibrantes sobre el negro, el
            choque de contrastes, las grandes luces de neón, los degradados y la
            arquitectura. Me encanta generar movimiento en mis diseños y
            dramatismo en mis fotografías.
          </p>
        </div>
      </div>

      {/* <!-- BRANDING --> */}

      <article className="branding">
        {mostrarTitulo(1)}
        <div className="card-wrapper">
          {mostrarCard(1)}
          {mostrarCard(2)}
          {mostrarCard(3)}
          {mostrarCard(4)}
          {mostrarCard(5)}
          {mostrarCard(6)}
        </div>
      </article>

      {/* <!-- UX/UI --> */}

      <article className="uxui">
        {mostrarTitulo(2)}
        <div className="card-wrapper">{mostrarCard(7)}</div>
      </article>

      {/* <!-- EDITORIAL --> */}

      <article className="editorial">
        {mostrarTitulo(3)}
        <div className="card-wrapper">
          {mostrarCard(8)}
          {mostrarCard(9)}
        </div>
      </article>
    </div>
  );
}

export default Home;
