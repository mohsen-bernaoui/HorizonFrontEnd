import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  BookOpen,
  Clock,
  GraduationCap,
  Users,
  Mail,
  Phone,
  Calendar,
  MapPin,
} from "lucide-react";
import { useParams } from "react-router-dom";
import { useGetTeacherById, useGetTeacherSchedule } from "@/hooks/useTeacher";
import { formatDate } from "@/utils/dateFormat";
import UpdateTeacherModal from "./updateTeacher";
import { Button } from "@/components/ui/button";

export function TeacherInfo() {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false); // State for dialog visibility

  const { userId } = useParams();
  const { data: teacher, isLoading, isError } = useGetTeacherById(userId);

    const { data: schedule } = useGetTeacherSchedule(userId);
  
    const calculateTotalHours = () => {
      let totalMinutes = 0;
  
      schedule?.forEach((scheduleItem) => {
        scheduleItem.days.forEach((dayItem) => {
          dayItem.times.forEach((timeItem) => {
            // Only include periods where the teacher matches userId
            if (timeItem.teacher._id === userId) {
              const [startHour, startMinute] = timeItem.start.split(":").map(Number);
              const [endHour, endMinute] = timeItem.end.split(":").map(Number);
  
              // Convert time to minutes and calculate duration
              const startInMinutes = startHour * 60 + startMinute;
              const endInMinutes = endHour * 60 + endMinute;
              totalMinutes += endInMinutes - startInMinutes;
            }
          });
        });
      });
  
      // Convert total minutes to hours
      const totalHours = Math.floor(totalMinutes / 60);
      const remainingMinutes = totalMinutes % 60;
  
      return `${totalHours}h ${remainingMinutes}min`;
    };
  
    const totalHours = calculateTotalHours();

    const calculateTotalStudents = () => {
      let totalStudents = 0;
    
      schedule?.forEach((scheduleItem) => {
        if (scheduleItem.classId?.students?.length) {
          totalStudents += scheduleItem.classId.students.length;
        }
      });
    
      return totalStudents;
    };

    const totalStudents = calculateTotalStudents();


  const handleUpdate = () => {
    setIsDialogOpen(true);
  };
  return (
    <div>
      <Card className="w-full mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            {teacher?.personalInfo?.lastName} {teacher?.personalInfo?.firstName}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {/* Department and Subjects */}

            {/* Additional Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center">
                <Calendar className="mr-2 h-4 w-4" />
                <span className="font-semibold">Date de Naissance:</span>
                <span className="ml-2">
                  {formatDate(teacher?.personalInfo?.dateOfBirth) ||
                    "Non spécifié"}
                </span>
              </div>
              <div className="flex items-center">
                <Mail className="mr-2 h-4 w-4" />
                <span className="font-semibold">E-mail:</span>
                <span className="ml-2">
                  {teacher?.personalInfo?.email || "Non spécifié"}
                </span>
              </div>
              <div className="flex items-center">
                <Phone className="mr-2 h-4 w-4" />
                <span className="font-semibold">Téléphone:</span>
                <span className="ml-2">
                  {teacher?.personalInfo?.phoneNumber || "Non spécifié"}
                </span>
              </div>
              <div className="flex items-center">
                <MapPin className="mr-2 h-4 w-4" />
                <span className="font-semibold">Adresse:</span>
                <span className="ml-2">
                  {teacher?.personalInfo?.address
                    ? `${
                        teacher.personalInfo.address.state || "Non spécifié"
                      }, ${
                        teacher.personalInfo.address.city || "Non spécifié"
                      }, ${teacher.personalInfo.address.zip || "Non spécifié"}`
                    : "Non spécifié"}
                </span>
              </div>
            </div>

            <Separator />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center">
                <BookOpen className="mr-2 h-4 w-4" />
                <span className="font-semibold">Department:</span>
                <span className="ml-2">
                  {teacher?.employmentInfo?.formation?.name || "Non spécifié"}
                </span>
              </div>

              <div className="flex items-center">
                <Calendar className="mr-2 h-4 w-4" />
                <span className="font-semibold">Date d'embauche:</span>
                <span className="ml-2">
                  {teacher?.employmentInfo?.hireDate
                    ? formatDate(teacher.employmentInfo.hireDate)
                    : "Non spécifié"}
                </span>
              </div>
              <div>
                <span className="font-semibold">Matières:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge variant="secondary">
                    {teacher?.employmentInfo?.course?.name || "Non spécifié"}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center">
                <span className="font-semibold">Taux horaire:</span>
                <span className="ml-2">
                  {teacher?.salaryInfo?.hourlyRate
                    ? `${teacher.salaryInfo.hourlyRate} Dt`
                    : "Non spécifié"}
                </span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold">Type d'emploi:</span>
                <span className="ml-2">
                  {teacher?.employmentInfo?.employmentType || "Non spécifié"}
                </span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold">
                  Heures de travail par mois:
                </span>
                <span className="ml-2">
                  {teacher?.salaryInfo?.workHours || "Non spécifié"}
                </span>
              </div>
            </div>
            <Separator />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex flex-col items-center p-2 bg-muted rounded-lg">
                <Clock className="h-5 w-5 mb-1" />
                <span className="text-sm font-medium">Années de service</span>
                <span className="text-2xl font-bold">
                  {teacher?.employmentInfo?.hireDate
                    ? (() => {
                        const hireDate = new Date(
                          teacher.employmentInfo.hireDate
                        );
                        const today = new Date();

                        const years =
                          today.getFullYear() - hireDate.getFullYear();
                        const months = today.getMonth() - hireDate.getMonth();

                        const adjustedYears = months < 0 ? years - 1 : years;
                        const adjustedMonths =
                          months < 0 ? months + 12 : months;

                        return `${adjustedYears} ans${
                          adjustedMonths > 0 ? ` et ${adjustedMonths} mois` : ""
                        }`;
                      })()
                    : "0 ans"}
                </span>
              </div>

              <div className="flex flex-col items-center p-2 bg-muted rounded-lg">
                <GraduationCap className="h-5 w-5 mb-1" />
                <span className="text-sm font-medium">Classes par Semaine</span>
                <span className="text-2xl font-bold">{totalHours}</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-muted rounded-lg">
                <Users className="h-5 w-5 mb-1" />
                <span className="text-sm font-medium">
                  Nombre total d'étudiants
                </span>
                <span className="text-2xl font-bold">{totalStudents}</span>
              </div>
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <Button
              onClick={handleUpdate}
              className="flex items-center justify-center px-4 py-2 rounded-md bg-green-800 text-white shadow hover:bg-green-700"
            >
              <span>Modifier</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <UpdateTeacherModal
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />
    </div>
  );
}
