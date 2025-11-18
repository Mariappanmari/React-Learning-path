function Technology(props) 
{
    return(
        <div className="tech-card">
            <img src={props.image} alt="picuture not available"/>
            <h4>{props.tech}</h4>
            <p>{props.desc}</p>
        </div>
    );

}

export default Technology