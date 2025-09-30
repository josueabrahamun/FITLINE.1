import React from "react";

interface NotificationsProps {
  notifications: { type: "success" | "alert"; message: string }[];
}

const Notifications: React.FC<NotificationsProps> = ({ notifications }) => {
  return (
    <div className="bg-gray-50 rounded-2xl shadow-md p-6 border border-gray-200">
      <h2 className="text-xl font-semibold text-black mb-4">📢 Notificaciones</h2>
      <div className="space-y-3">
        {notifications.length > 0 ? (
          notifications.map((note, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg flex items-center gap-3 shadow-sm ${
                note.type === "success"
                  ? "bg-green-50 border border-green-400 text-green-800"
                  : "bg-red-50 border border-red-400 text-red-800"
              }`}
            >
              <span className="text-lg">
                {note.type === "success" ? "✅" : "⚠️"}
              </span>
              <p>{note.message}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-600">No tienes notificaciones pendientes 🎉</p>
        )}
      </div>
    </div>
  );
};

export default Notifications;
