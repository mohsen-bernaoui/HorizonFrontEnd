import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCourseById, useUpdateCourse } from "@/hooks/useCourse";
import { useParams, useNavigate } from "react-router-dom";

const formSchema = z.object({
  name: z.string().min(2, { message: "Le nom du cours est requis" }),
  description: z.string().min(10, { message: "La description doit contenir au moins 10 caractères" }),
});

export default function UpdateCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: courseData, isLoading: isCourseLoading, error: courseError } = useCourseById(id);
  const updateCourseMutation = useUpdateCourse();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    if (courseData) {
      form.reset(courseData);
    }
  }, [courseData, form]);

  const onSubmit = (values) => {
    updateCourseMutation.mutate(
      { id, updates: values },
      {
        onSuccess: () => {
          form.reset();
          navigate("/courses");
        },
        onError: (error) => {
          console.error("Erreur lors de la mise à jour :", error);
        },
      }
    );
  };

  if (isCourseLoading) {
    return <p>Chargement des données...</p>;
  }

  if (courseError) {
    return <p>Erreur lors du chargement des données.</p>;
  }

  return (
    <div className="max-w-full mx-auto p-4 lg:p-6">
      <h1 className="text-2xl font-bold mb-4 lg:mb-6 text-center">Mettre à Jour le Cours</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 lg:gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom du cours</FormLabel>
                <FormControl>
                  <Input placeholder="Nom du cours" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Input placeholder="Description" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
         
         
          <Button type="submit">Mettre à Jour le Cours</Button>
        </form>
      </Form>
    </div>
  );
}
