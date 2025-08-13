import React, {Component} from "react";

class ClassCounter extends Component {
    constructor(props) {
        super(props);

        // Initialize state
        this.state = {
            count : 0
        };
    }

    increment = () => {
        // Use functional setState to ensure correct state update
        this.setState((prevState) => ({
            count: prevState.count + 1,
        }));
    }

    decrement = () => {
        // Use functional setState to ensure correct state update
        this.setState(prevState => ({
            count: prevState.count -1,
        }));
    }

    render(){
        return (
            <div className="counter-card">
                <h3>Class Component</h3>
                <div className="counter-display">{this.state.count}</div>
                <div className="button-group">
                    <button 
                    // Decrement button, disabled if count is 0
                        onClick={this.decrement} 
                        disabled={this.state.count === 0}
                    >
                        -
                    </button>
                    <button onClick={this.increment}>+</button>
                </div>
            </div>
        )
    }
}

export default ClassCounter;