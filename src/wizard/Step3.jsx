import { useFormContext } from "react-hook-form"
import { InputValidate } from "../validators/InputValidate";



export default function Step3 ({prevStep}){

    const {
    register,
    formState:{errors}
  } = useFormContext()

    return (
        <>
          <div className="step-holder">
            <h1>Korak 3</h1>

            <div className="form-holder">


                <div className="input-holder">
                    <textarea
                    placeholder="Vas portfolio"
                    {...register("portfolio",InputValidate)}
                    />
                    {errors.portfolio && <p>{errors.portfolio.message}</p>}
                </div>
                
                <div className="input-holder">
                    <select {...register("gender",{ required: true })}>
                        <option value="">Izaberi pol</option>
                        <option value="female">Zenski</option>
                        <option value="male">Muski</option>
                    </select>       
                    {errors.gender && <p>Molimo vas izaberite ponudjeno</p>}             
                </div>

                <div className="input-holder">
                    <select {...register("position",{ required: true })}>
                        <option value="">Izaberi poziciju</option>
                        <option value="developer">Developer</option>
                        <option value="designer">Dizajner</option>
                    </select>      
                    {errors.position && <p>Molimo vas izaberite ponudjeno</p>}                
                </div>

                
            </div>
            <div className="btn-holder">
                <button type="button" onClick={prevStep}>Nazad</button>

                <button type="submit">Posalji</button>
            </div>
          </div>
        </>
    )
}