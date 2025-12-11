function SectionTitle ({li1, li2, li3, li4, title, description}) {

    return(
        <div className="wrapper-titulo">
          <h2>{title}</h2>
          <div className="wrapper-description">
            <ul>
              <li>{li1}</li>
              <li>{li2}</li>
              <li>{li3}</li>
              <li>{li4}</li>
            </ul>
            <p>
              {description}
            </p>
          </div>
        </div>
    )

}

export default SectionTitle