

import * as React from "react";
import { TrendingUp } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

type Student = {
  _id: string;
  personalInfo: {
    firstName: string;
    lastName: string;
    dateOfBirth: string; // YYYY-MM-DD format
  };
  enrollmentInfo: {
    formationId: string;
    registrationDate: string;
    classId: string;
  };
};

type Props = {
  students: Student[]; // List of students in the class
};

export function ClassDetailsChart({ students }: Props) {
    console.log('Students:', students);

    // Vérifiez si les étudiants sont valides
    if (!Array.isArray(students) || students.length === 0) {
      console.error("students is not a valid array or is empty", students);
      return <div>Aucune donnée disponible</div>;
    }
  
    // Calculer le nombre total d'étudiants
    const totalStudents = students.length;
  
    return (
      <Card className="flex flex-col p-6 bg-white shadow-xl rounded-lg">
        <CardHeader className="flex items-center justify-between pb-4">
          <CardTitle className="text-xl font-semibold">Total des étudiants dans cette classe</CardTitle>
          <TrendingUp className="text-primary h-6 w-6" />
        </CardHeader>
        <CardContent className="flex-1 text-center">
          <div className="relative flex items-center justify-center">
            {/* Cercle de progression animé */}
            <motion.div
              className="absolute w-32 h-32 border-8 border-blue-500 rounded-full animate-spin-slow"
              style={{
                borderTopColor: "transparent",
              }}
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 6,
                ease: "linear",
              }}
            />
            {/* Affichage du nombre total d'étudiants */}
            <p className="text-4xl font-bold text-gray-800 relative z-10">{totalStudents}</p>
          </div>
         
        </CardContent>
        <CardFooter className="text-center pt-4">
          <p className="text-sm text-gray-400">Ces données sont mises à jour en temps réel</p>
        </CardFooter>
      </Card>
    );
  }