import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function CalendarInput({
  name,
  label,
  selectedDate,
  onSelect,
  minDate,
}: {
  name: string
  label: string
  selectedDate: Date | null
  onSelect: (date: Date) => void
  minDate?: Date;
}) {
  return (
    <FormItem className="flex flex-col">
      <FormLabel>{label}</FormLabel>
      <Popover>
        <PopoverTrigger asChild>
          <FormControl>
            <Button
              variant={"outline"}
              className={cn(
                "w-[240px] pl-3 text-left font-normal",
                !selectedDate && "text-muted-foreground"
              )}
            >
              {selectedDate ? (
                format(selectedDate, "PPP")
              ) : (
                <span>Choisissez une date</span>
              )}
              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
            </Button>
          </FormControl>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              if (date) {
                // Conversion de la date sélectionnée en UTC
                const selectedDateUTC = new Date(
                  date.getTime() - date.getTimezoneOffset() * 60000
                );
                onSelect(selectedDateUTC);  // Passer la date UTC à la fonction onSelect
              }
            }}
            // disabled={(date) => {
            //   const today = new Date();
            //   today.setHours(0, 0, 0, 0);  // Réinitialise les heures à minuit pour éviter la comparaison de l'heure
            //   return date < today;
            // }}
            initialFocus
           
          />
        </PopoverContent>
      </Popover>
      <FormMessage />
    </FormItem>
  )
}
