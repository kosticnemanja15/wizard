

export const InputValidate = {
    required:"Ne moze prazno polje",
    validate:(v) => v.trim() !== "" || "Ne može samo razmak "
}