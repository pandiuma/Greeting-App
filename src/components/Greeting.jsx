function Greeting({ name }) {
  const style = {
    backgroundColor: "#cce6ff",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
  };

  return <div style={style}>Hello, {name}!</div>;
}

export default Greeting;