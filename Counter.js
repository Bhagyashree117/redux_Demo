//connect the store and reducer in component

import { type } from "@testing-library/user-event/dist/type"
import { connect } from "react-redux"

const Counter = ({counter, increment, decrement}) => {
    return (
        <>
        <p>Counter: {counter}</p>
        <p><button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button></p>
        </>
    )
}

//The mapStateToProps function connects the component to the Redux store,
//letting it access the counter value from the stores state

const mapStateToProps = (state) => ({
    counter: state.counter
})

//the mapDispatchToProps function connects the component to dispatch actions,
//enabling it to send "INCREMENT" or "DECREMENT" signals to the Redux store
//to update the counter value.

const mapDispatchToProps = (dispatch) => ({
    increment: () => dispatch({type: "Increment"}),
    decrement: () => dispatch({type: "Decrement"})
})

export default connect(mapStateToProps, mapDispatchToProps)(Counter);