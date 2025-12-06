export default function Home() {
  return (
    <div className="container">
      <div className="hero">
        <div>
          <h1>ChargeNet Navigator</h1>
          <p>Discover, plan, and manage EV charging with real-time updates and eco-friendly tools.</p>
        </div>
      </div>
      <div className="features">
        <div className="card"><h3>Station Locator</h3><p>Find nearby charging stations with filters and interactive maps.</p></div>
<div className="card"><h3>Route Planning</h3><p>Plan trips with optimized charging stops and estimated times.</p></div>
<div className="card"><h3>Real-Time Updates</h3><p>Stay informed about station availability, pricing, and maintenance.</p></div>
<div className="card"><h3>User Reviews</h3><p>Share and view ratings, tips, and feedback from EV drivers.</p></div>
<div className="card"><h3>Environmental Tracker</h3><p>Track your carbon emissions savings and eco-impact over time.</p></div>
<div className="card"><h3>Operator Tools</h3><p>Manage charging stations with analytics, monitoring, and promotions.</p></div>
      </div>
      <div className="about">
        <h2>About</h2>
        <p>ChargeNet Navigator connects EV drivers with reliable charging stations while promoting sustainability and clean energy adoption. Simplify your electric journey with innovative tools and a global network.</p>
      </div>
    </div>
  );
}