import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from 'react-toastify';
import {
  approveCandidate,
  rejectCandidate
} from "../features/recruitment/recruitmentSlice";

const RecruitmentDashboard = () => {
  const candidates = useSelector(
    (state) => state.recruitment.candidates
  );

  const dispatch = useDispatch();

  const handleApprove = (candidateId, candidateName) => {
    dispatch(approveCandidate(candidateId));
    toast.success(`✅ ${candidateName} has been approved!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const handleReject = (candidateId, candidateName) => {
    dispatch(rejectCandidate(candidateId));
    toast.error(`❌ ${candidateName} has been rejected!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  return (
    <div className="dashboard">
      <h2 className="dashboard-header">🏦 HR Recruitment Dashboard</h2>

      {candidates.map((candidate) => (
        <div key={candidate.id} className="candidate-card">
          <h3 className="candidate-name">{candidate.name}</h3>
          <p className={`candidate-status status-${candidate.status.toLowerCase()}`}>
            Status: {candidate.status}
          </p>

          <div className="action-buttons">
            <button
              className="btn btn-approve"
              onClick={() =>
                handleApprove(candidate.id, candidate.name)
              }
            >
              Approve
            </button>

            <button
              className="btn btn-reject"
              onClick={() =>
                handleReject(candidate.id, candidate.name)
              }
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecruitmentDashboard;
