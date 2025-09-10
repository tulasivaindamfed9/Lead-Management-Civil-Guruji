import { useState } from 'react';
import LeadForm from '../components/LeadForm';
import LeadList from '../components/LeadList';

function Leads() {
  const [leads, setLeads] = useState([]);

  // Add new lead to list
  const addLead = (newLead) => {
    setLeads([...leads, newLead]);
  };

  return (
    <div className="container mt-5">
      <h2>Capture Lead</h2>
      <LeadForm onAddLead={addLead} />
      <LeadList leads={leads} />
    </div>
  );
}

export default Leads;
