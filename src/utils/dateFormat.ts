export function formatDate(dateString: string, locale: string = "fr-FR"): string {
    try {
      const date = new Date(dateString);
      const options: Intl.DateTimeFormatOptions = {
        day: "numeric",
        month: "long",
        year: "numeric",
      };
      return new Intl.DateTimeFormat(locale, options).format(date);
    } catch (error) {
      console.error("Invalid date format:", dateString);
      throw new Error("Unable to format the date.");
    }
  }