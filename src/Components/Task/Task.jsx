import React from 'react';


const Task = ({ taskStatus, onComplete }) => {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Task Status</h1>
      <div className='bg-base-100 shadow border rounded-2xl border-base-300 p-2 mt-7 space-y-4'>
        {taskStatus.map((title, id) => (
          <div key={id} className="p-2 bg-base-200 rounded flex items-center justify-between">
            <span>{title}</span>
           <button
       className="btn btn-outline btn-success btn-sm"
  onClick={() => {
    onComplete(id);
    
  }}
>
  Complete
</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Task;