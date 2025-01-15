import React from "react";
import { useParams } from "react-router-dom";
import { useGetGradesByStudentId } from "@/hooks/useGrades";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Card } from "@/components/ui/card";

export default function ViewGrades() {
  const { studentId } = useParams();
  const { data: fetchedData, isLoading, error } = useGetGradesByStudentId(studentId);

  const calculateAverage = (courses) => {
    const totalWeightedGrades = courses.reduce((sum, course) => sum + course.grade * course.coefficient, 0);
    const totalCoefficients = courses.reduce((sum, course) => sum + course.coefficient, 0);
    return totalCoefficients ? (totalWeightedGrades / totalCoefficients).toFixed(2) : "N/A";
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Erreur lors de la récupération des notes.</p>;

  // If the data exists, extract the formations from the object
  const studentName = fetchedData?.studentName;
  const formations = fetchedData ? Object.values(fetchedData.grades) : [];

  return (
    <div>
      <Card className="mt-10 bg-white px-9 flex justify-center items-center p-10 rounded-lg shadow-md mx-8">
        <div className="w-full max-w-full">
          {/* Display Student Name */}
          {studentName && (
            <h1 className="text-2xl font-bold mb-6 text-gray-800">
              Notes de {studentName}
            </h1>
          )}

          {/* Iterate over the formations */}
          {formations.map((formation, index) => {
            const generalAverage = calculateAverage(formation.courses);

            return (
              <div key={index} className="mb-10">
                {/* Display Formation Details */}
                <h3 className="text-lg font-bold text-gray-800">
                  Formation: {formation.formationName} | Type: {formation.formationType} | Niveau: {formation.formationLevel}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Moyenne Générale :{" "}
                  <span
                    style={{
                      color: generalAverage >= 10 ? "green" : "red",
                      fontWeight: "bold",
                    }}
                  >
                    {generalAverage}
                  </span>
                </p>

                {/* Display the Courses Table */}
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course Name</TableHead>
                      <TableHead>Coefficient</TableHead>
                      <TableHead>Note</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {formation.courses.map((course) => (
                      <TableRow key={course.courseId}>
                        <TableCell>{course.courseName}</TableCell>
                        <TableCell>{course.coefficient}</TableCell>
                        <TableCell>
                          <span
                            style={{
                              color: course.grade >= 10 ? "green" : "red",
                              fontWeight: "bold",
                            }}
                          >
                            {course.grade}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
