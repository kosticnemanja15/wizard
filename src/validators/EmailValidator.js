
export const EmailValidator = {
    required: "Email je obavezan",
    validate: (value) => {
      if (value.trim() === "") {
        return "Ne može samo razmak"
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

      return emailRegex.test(value) || "Neispravan email"
    }



}