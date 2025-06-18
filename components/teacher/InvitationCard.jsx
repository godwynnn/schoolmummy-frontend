import React from "react";
import { Link } from "react-router-dom";

function InvitationCard({ invitation }) {
  return (
    <div className="rounded-lg border border-neutral-200 md:w-xl w-full">
      <Link to={`/sms/teacher/invite/${invitation.id}`} className="p-3 block">
        <div className="flex justify-between">
          <p className="text-gray-600 text-xs">Invitation</p>
          <p className="text-gray-400 text-xs">
            {invitation.is_accepted ? (
              <span className="px-2 py-1 text-xs rounded-lg bg-green-50 text-green-900">
                Accepted
              </span>
            ) : invitation.is_rejected ? (
              <span className="px-2 py-1 text-xs rounded-lg bg-red-50 text-red-900">
                Rejected
              </span>
            ) : (
              <span className="px-2 py-1 text-xs rounded-lg bg-blue-50 text-blue-900">
                Pending
              </span>
            )}
          </p>
        </div>
        <p className="text-sm">
          {invitation.first_name} {invitation.last_name} invitationed to join{" "}
          <strong>{invitation.school?.name}</strong>
        </p>
        <p className="text-gray-400 text-xs">
          {new Date(invitation.date_time_added).toDateString()}
        </p>
      </Link>
    </div>
  );
}

export default InvitationCard;
