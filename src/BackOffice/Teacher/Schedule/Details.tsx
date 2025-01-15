import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarCheck2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetTeacherSchedule } from "@/hooks/useTeacher";

export default function TeacherSchedule() {
  const { userId } = useParams();
  const { data: schedule, isLoading, isError } = useGetTeacherSchedule(userId);
  console.log("schedule", schedule);



  const timePeriods = [
    "08:00 - 10:00",
    "10:00 - 12:00",
    "12:00 - 14:00",
    "14:00 - 16:00",
    "16:00 - 18:00",
  ];

  const dayMap = {
    Monday: "Lundi",
    Tuesday: "Mardi",
    Wednesday: "Mercredi",
    Thursday: "Jeudi",
    Friday: "Vendredi",
    Saturday: "Samedi",
  };

  const timePeriodColors = {
    "08:00 - 10:00": {
      bg: "bg-blue-50",
      border: "border-blue-600",
      text: "text-blue-600",
    },
    "10:00 - 12:00": {
      bg: "bg-green-50",
      border: "border-green-600",
      text: "text-green-600",
    },
    "12:00 - 14:00": {
      bg: "bg-yellow-50",
      border: "border-yellow-600",
      text: "text-yellow-600",
    },
    "14:00 - 16:00": {
      bg: "bg-orange-50",
      border: "border-orange-600",
      text: "text-orange-600",
    },
    "16:00 - 18:00": {
      bg: "bg-red-50",
      border: "border-red-600",
      text: "text-red-600",
    },
  };

  const daysOfWeekInFrench = Object.values(dayMap);

  return (
    <div className="">
      <Card className="">
        <CardHeader>
          <CardTitle className="flex items-center">
            <CalendarCheck2 className="mr-2 h-6 w-6" />
            Emploi de Temps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Jour</TableHead>
                {timePeriods.map((timePeriod, index) => (
                  <TableHead key={index}>{timePeriod}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {daysOfWeekInFrench.map((dayInFrench, index) => {
                const englishDay = Object.keys(dayMap)?.find(
                  (key) => dayMap[key] === dayInFrench
                );
                const daySchedule = schedule?.find((scheduleItem) =>
                  scheduleItem.days.some(
                    (dayItem) => dayItem.day === englishDay
                  )
                );
                const dayClasses = daySchedule
                  ? daySchedule?.days?.find(
                      (dayItem) => dayItem.day === englishDay
                    )
                  : null;

                return (
                  <TableRow key={index}>
                    <TableCell>{dayInFrench}</TableCell>
                    {timePeriods.map((timePeriod) => {
                      const timeSlot = dayClasses
                        ? dayClasses?.times?.find(
                            (timeItem) =>
                              timeItem.start === timePeriod.split(" - ")[0]
                          )
                        : null;

                      const timePeriodStyle =
                        timePeriodColors[timePeriod] || {
                          bg: "bg-purple-50",
                          border: "border-purple-600",
                          text: "text-purple-600",
                        };

                      return (
                        <TableCell key={timePeriod}>
                          <div className="w-full h-full border-gray-200">
                            {timeSlot && timeSlot.teacher._id === userId ? (
                              <div
                                className={`w-full h-full rounded p-1 shadow-lg border-l-2 ${timePeriodStyle.bg} ${timePeriodStyle.border}`}
                              >
                                <p
                                  className={`text-xs font-normal text-gray-900`}
                                >
                                  <span className="font-bold">Matière:</span>{" "}
                                  {timeSlot.course?.name || "N/A"}
                                </p>
                                <p
                                  className={`text-xs font-normal text-gray-900`}
                                >
                                  <span className="font-bold">Salle:</span>{" "}
                                  {timeSlot.room?.nameSalle || "N/A"}
                                </p>
                                <p
                                  className={`text-xs font-normal text-gray-900`}
                                >
                                  <span className="font-bold">Classe:</span>{" "}
                                  {daySchedule?.classId
                                    ? `${daySchedule.classId.level} ${daySchedule.classId.formationId.name}`
                                    : "N/A"}
                                </p>
                                <p
                                  className={`text-xs font-semibold ${timePeriodStyle.text}`}
                                >
                                  {timeSlot.start} - {timeSlot.end}
                                </p>
                              </div>
                            ) : (
                              <div className="h-full hover:bg-stone-100"></div>
                            )}
                          </div>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
              {/* Render empty cells if schedule is empty */}
              {schedule?.length === 0 && (
                <TableRow>
                  <TableCell className="text-center" colSpan={timePeriods.length + 1}>
                    Aucune donnée disponible
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
