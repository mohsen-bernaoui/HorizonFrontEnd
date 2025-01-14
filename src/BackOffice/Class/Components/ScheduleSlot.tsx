const ScheduleSlot = ({ day, time, onClick }) => {
  return (
    <div
      className="w-full h-20 border-b border-gray-200 p-1.5" // Ajout de mx-1 et my-2 pour espacer les créneaux
      onClick={() => onClick(day, time)}
    >
      {time ? (
        <div className="w-full h-full rounded p-1.5 border-l-2 border-purple-600 bg-purple-50">
          <p className="text-xs font-normal text-gray-900 mb-px">Matière : {time.course?.name || "N/A"}</p>
          <p className="text-xs font-normal text-gray-900 mb-px">Salle : {time.room?.name || "N/A"}</p>
          <p className="text-xs font-normal text-gray-900 mb-px">Professeur : {time.teacher?.name || "N/A"}</p>
          <p className="text-xs font-semibold text-purple-600">{time.start} - {time.end}</p>
        </div>
      ) : (
        <div className="h-32 lg:h-28 p-0.5 md:p-3.5 border-t border-r border-gray-200 transition-all hover:bg-stone-100"></div>
      )}
    </div>
  );
};

export default ScheduleSlot;
