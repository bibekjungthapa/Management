function ProductCard(props) {

    return (
      <div
        style={{
          border: "1px solid grey",
          padding: "10px",
          margin: "10px",
          borderRadius: "8px",
        }}
      >
        <h2>{props.name}</h2>
        <p>Price: {props.price}</p>
      </div>
    );
  }
  
  export default ProductCard;