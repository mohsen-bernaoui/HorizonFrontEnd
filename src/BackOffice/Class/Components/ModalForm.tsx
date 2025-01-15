import React, { useState } from "react";
import { useCoursesByClassId } from '@/hooks/useFormation'
import { useAvailableRooms } from '@/hooks/useSchedule'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
const ScheduleModal = ({ classid, isOpen, onClose, onSave }) => {
  const { data: courses, error, isLoading } = useCoursesByClassId(classid);
  const [day, setDay] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const { data: salle, errorsalle, isLoadingsalle } = useAvailableRooms(day, start, end);
  const form = useForm<z.infer>({

    defaultValues: {

      course: "",
      room: "",
      teacher: [],
      start: "",
      end: "",
      

    },
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...form, [name]: value });
  };

  const handleSubmit = () => {
    onSave(form); // Enregistre les données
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
        <h2 className="text-xl font-bold mb-4">Ajouter une seance </h2>
        <Form {...form} >
          <form className="space-y-4">
            <div>
              <FormField
                control={form.control}
                name="formationId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>jour</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un jour" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent value={day} onChange={(e) => setDay(e.target.value)}>
                        <SelectItem value="Monday">Lundi</SelectItem>
                        <SelectItem value="Tuesday">Mardi</SelectItem>
                        <SelectItem value="Wednesday">Mercredi</SelectItem>
                        <SelectItem value="Thursday">Jeudi</SelectItem>
                        <SelectItem value="Friday">Vendredi</SelectItem>
                        <SelectItem value="Saturday">Samedi</SelectItem>

                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex space-x-4">
              <div>
                <label className="block font-bold">Début</label>
                <input
                  type="time"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block font-bold">Fin</label>
                <input
                  type="time"
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <FormField
                control={form.control}
                name="formationId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Matière</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez une coure" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {isLoading && <SelectItem disabled>Chargement...</SelectItem>}
                        {error && <SelectItem disabled>Erreur de chargement</SelectItem>}
                        {courses?.map((course) => (
                          <SelectItem key={course._id} value={course._id}>
                            {course.courseName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div>
              <FormField
                control={form.control}
                name="formationId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Salle</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez une salle" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {isLoadingsalle && <SelectItem disabled>Chargement...</SelectItem>}
                        {errorsalle && <SelectItem disabled>Erreur de chargement</SelectItem>}
                        {salle?.map((salle) => (
                          <SelectItem key={salle._id} value={salle._id}>
                            {salle.nameSalle}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div>
              <label className="block font-bold">Professeur</label>
              <input
                type="text"
                name="teacher"
                // value={formData.teacher}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>

          </form>
        </Form>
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
