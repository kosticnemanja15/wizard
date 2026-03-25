import { motion } from "framer-motion"

export default function ProgressBar({ step, totalSteps }) {

  const progress = (step / totalSteps) * 100

  return (
    <div style={{ marginBottom: "30px" }}>

      
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "10px"
      }}>
        {[...Array(totalSteps)].map((_, i) => {
          const index = i + 1

          return (
            <div
              key={index}
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                background:
                  step >= index ? "#4CAF50" : "#ccc",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                transition: "0.3s"
              }}
            >
              {index}
            </div>
          )
        })}
      </div>

      
      <div style={{
        width: "100%",
        height: "8px",
        background: "#eee",
        borderRadius: "5px",
        overflow: "hidden"
      }}>

        <motion.div
          style={{
            height: "100%",
            background: "#4CAF50"
          }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4 }}
        />

      </div>

    </div>
  )
}