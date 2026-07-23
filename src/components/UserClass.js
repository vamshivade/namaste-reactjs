import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    console.log(props);

    this.state = {
      count: 0,
      count2: 2,
    };
  }
  render() {
    const cardStyles = {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      marginTop: "20px",
    };

    console.log(this.state);
    const { count, count2 } = this.state;

    return (
      <div>
        <h1>Count: {count}</h1>
        <h1>Count2: {count2}</h1>
        <button
          onClick={() => {
            this.setState({
              count: this.state.count + 1,
              count2: this.state.count2 + 2,
            });
            // this.setState((prevState) => ({ count: prevState.count + 1 }));
          }}
        >
          Click
        </button>
        <h1>UserClass Page</h1>
        <div style={cardStyles}>
          <h1>Name: Vamshi</h1>
          <h2>Location: Hyderabad</h2>
        </div>
      </div>
    );
  }
}

export default UserClass;
