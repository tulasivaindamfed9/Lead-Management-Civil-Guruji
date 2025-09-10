import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container text-center mt-5">
      <h1>Lead Management System</h1>
      <Link to="/leads" className="btn btn-primary mt-3">Go to Leads</Link>
    </div>
  );
}

export default Home;
