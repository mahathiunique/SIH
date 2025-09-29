import React from "react";

const rooms = [
  { id: "electrical", title: "Electrical Learners", members: 124 },
  { id: "plumbing", title: "Plumbing Helpdesk", members: 88 },
  { id: "careers", title: "Career Advice", members: 230 },
];

const SocialPopup = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-2/3 shadow-lg relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl">✖</button>

        <h2 className="text-2xl font-bold mb-4">👥 Social & Peer Rooms</h2>

        <div className="grid grid-cols-3 gap-4">
          {rooms.map((r) => (
            <div key={r.id} className="p-4 bg-gray-50 rounded flex flex-col justify-between">
              <div>
                <div className="font-semibold">{r.title}</div>
                <div className="text-sm text-gray-600 mt-1">{r.members} members</div>
              </div>
              <div className="mt-4">
                <button onClick={() => alert(`Joining ${r.title}...`)} className="bg-blue-600 text-white px-3 py-1 rounded">
                  Join Room
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-gray-600">
          Join a room to discuss course topics, ask for help, and collaborate on projects.
        </p>
      </div>
    </div>
  );
};

export default SocialPopup;
