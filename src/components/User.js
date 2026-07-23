const User = (props) => {
  const { name } = props;
  const cardStyles = {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "20px",
  };

  return (
    <div>
      <h1>User Page</h1>
      <div style={cardStyles}>
        <h1>Name: {name}</h1>
        <h2>Location: Hyderabad</h2>
      </div>
    </div>
  );
};

export default User;
