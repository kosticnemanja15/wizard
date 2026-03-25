export default function Success({ data }) {

  if (!data) return null

  const key = `${data.position || "unknown"}-${data.gender || "unknown"}`

  const content = {
    "developer-male": {
      title: "Dobrodošao, developeru",
      text: "Spreman si za izazove!"
    },
    "developer-female": {
      title: "Dobrodošla, developerko",
      text: "Čekaju te sjajne coding prilike!"
    },
    "designer-male": {
      title: "Dobrodošao, dizajneru",
      text: "Kreativni projekti su pred tobom!"
    },
    "designer-female": {
      title: "Dobrodošla, dizajnerko",
      text: "UX/UI svet te čeka!"
    }
  }

  const selected = content[key]

  return (
    <div className="result-holder">

      <h2>Hvala, {data.firstName}!</h2>

      {selected ? (
        <>
          <h3>{selected.title}</h3>
          <p>{selected.text}</p>
        </>
      ) : (
        <p>Hvala na prijavi!</p>
      )}

    </div>
  )
}