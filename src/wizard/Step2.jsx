import { useFormContext } from "react-hook-form"
import { InputValidate } from "../validators/InputValidate";


export default function Step2({nextStep, prevStep}){

  const {
    register,
    trigger,
    formState:{errors}
  } = useFormContext()

  const handleNext = async () => {
    const valid = await trigger(["jobDescription","experience"])
    if(valid) nextStep()
  }

  return (
    <div>
      <div className="step-holder">

        <h2>Korak 2</h2>
        
        <div className="form-holder">
          <div className="input-holder">
            <textarea
              placeholder="Opis posla"
              {...register("jobDescription",InputValidate)}
            />
            {errors.jobDescription && <p>{errors.jobDescription.message}</p>}
          </div>

          <div className="input-holder">
            <textarea
              placeholder="Iskustvo"
              {...register("experience",InputValidate)}
            />
            {errors.experience && <p>{errors.experience.message}</p>}
          </div>

        </div>

        <div className="btn-holder">
                <button type="button" onClick={prevStep}>
                  Nazad
                </button>

                <button type="button" onClick={handleNext}>
                  Sledeci korak
                </button>
        </div>

      </div>


    </div>
  )
}