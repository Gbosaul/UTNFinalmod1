function Grid ({id, imagen}){
    return(
    
    <img className={`item-${id}`} src={imagen} alt=""/>
    
    )
}

export default Grid