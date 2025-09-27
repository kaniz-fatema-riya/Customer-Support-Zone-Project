import React, { use } from "react";
import { toast } from "react-toastify";
import Task from "../Task/Task";
import Resolved from "../Resolved/Resolved";

const CustomerCards = ({
  ticketsPromise,
  setInProgressCount,
  inProgressCount,
  setTaskStatus,
  taskStatus,
  allTickets,
  setAllTickets,
  resolvedTasks,
  onComplete,
}) => {
  // ✅ Step 4: Use the promise to get data
  const ticketsData = use(ticketsPromise);

  // ✅ Step 4: If ticket state in App is empty, hydrate it
  if (allTickets.length === 0 && ticketsData.length > 0) {
    setAllTickets(ticketsData); // One-time hydration
  }

  const handleCardClick = (ticket) => {
    setInProgressCount(inProgressCount + 1);
    setTaskStatus((prev) => [...prev, ticket.title]);

    toast.success("In Progress!", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  return (
    <div className="container grid grid-cols-1 md:grid-cols-4 gap-4 space-y-10">
      <div className="col-span-3 space-y-3">
        <h1 className="text-3xl font-semibold">Customers Ticket</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          {allTickets.map((ticket) => (
            <div
              key={ticket.id}
              onClick={() => handleCardClick(ticket)}
              className="card bg-base-100 shadow border border-base-300 w-full"
            >
              <div className="card-body p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <h2 className="card-title text-base">{ticket.title}</h2>
                  <div className="badge badge-success text-white text-xs">
                    {ticket.status}
                  </div>
                </div>
                <p className="text-sm text-base-content">
                  {ticket.description}
                </p>
                <div className="flex flex-wrap justify-between items-center text-xs text-base-content">
                  <div className="flex items-center gap-2">
                    <span className="opacity-60">#{ticket.id}</span>
                    <span className="badge badge-error text-white text-[10px]">
                      {ticket.priority} Priority
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>{ticket.customer}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3 w-3 opacity-60"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span>{ticket.createdAt}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-1">
        <Task taskStatus={taskStatus} onComplete={onComplete} />
        <Resolved resolvedTasks={resolvedTasks} />
      </div>
    </div>
  );
};

export default CustomerCards;
