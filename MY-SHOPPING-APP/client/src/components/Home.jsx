import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <h1>Home</h1>
      <nav>
        <Link to="/counter">Counter App</Link>
        <Link to="/stopwatch">Stopwatch</Link>
      </nav>
    </div>
  )
}

export default Home