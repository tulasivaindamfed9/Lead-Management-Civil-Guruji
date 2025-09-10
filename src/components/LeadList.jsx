import React from "react";

function LeadList({ leads }) {
  return (
    <div className="mt-5">
      <h4 className="text-secondary mb-3">Leads</h4>
      <div className="row">
        {leads.map((lead, index) => (
          <div key={index} className="col-md-6 mb-3">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{lead.name}</h5>
                <p className="card-text mb-1"><strong>Email:</strong> {lead.email}</p>
                <p className="card-text"><strong>Phone:</strong> {lead.phone}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
 export default LeadList;