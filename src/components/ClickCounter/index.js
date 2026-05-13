import './index.css'

import {Component} from 'react'

class ClickCounter extends Component {
  state = {count: 0}

  Increment = () => {
    this.setState(prevState => ({
      count: prevState.count + 1,
    }))
  }

  render() {
    const {count} = this.state

    return (
      <div className="container">
        <div>
          <h1 className="heading">
            The button has been clicked{' '}
            <span className="zerostyle">{count}</span> times
          </h1>

          <p className="paragraph">Click the button to increase the count!</p>

          <button className="button" type="button" onClick={this.Increment}>
            Click Me!
          </button>
        </div>
      </div>
    )
  }
}

export default ClickCounter
