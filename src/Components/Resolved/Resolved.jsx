import React from 'react';

const Resolved = ({ resolvedTasks }) => {
  return (
    <div className="mt-10">
      <h1 className="text-2xl font-semibold">Resolved Tasks</h1>
      <div className='bg-base-100 shadow border rounded-2xl border-base-300 p-2 mt-4 space-y-2'>
        {resolvedTasks.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-2">No tasks resolved yet.</p>
        ) : (
          resolvedTasks.map((task, index) => (
            <div key={index} className="p-2 bg-green-100 rounded text-sm">
              {task}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Resolved;
