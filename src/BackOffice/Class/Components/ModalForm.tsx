import React, { useState } from "react";

const ScheduleModal = ({ isOpen, day, time, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    course: time?.course?.name || "",
    room: time?.room?.name || "",
    teacher: time?.teacher?.name || "",
    start: time?.start || "",
    end: time?.end || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    onSave(day, formData); // Enregistre les données
    onClose(); // Ferme le modal
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-lg p-6 relative w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4">Détails pour {day}</h2>
        <form className="space-y-4">
          <div>
            <label className="block font-bold">Matière</label>
            <input
              type="text"
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block font-bold">Salle</label>
            <input
              type="text"
              name="room"
              value={formData.room}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block font-bold">Professeur</label>
            <input
              type="text"
              name="teacher"
              value={formData.teacher}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div className="flex space-x-4">
            <div>
              <label className="block font-bold">Début</label>
              <input
                type="time"
                name="start"
                value={formData.start}
                onChange={handleChange}
                className="border p-2 rounded"
              />
            </div>
            <div>
              <label className="block font-bold">Fin</label>
              <input
                type="time"
                name="end"
                value={formData.end}
                onChange={handleChange}
                className="border p-2 rounded"
              />
            </div>
          </div>
        </form>
        <div className="flex justify-end space-x-4 mt-6">
          <button
            className="bg-gray-300 px-4 py-2 rounded"
            onClick={onClose}
          >
            Annuler
          </button>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={handleSubmit}
          >
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleModal;
