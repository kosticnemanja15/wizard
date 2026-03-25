import { useFormContext } from "react-hook-form"
import { EmailValidator } from "../validators/EmailValidator";
import { InputValidate } from "../validators/InputValidate";


export default function Step1 ({nextStep}){

    const {
        register,
        trigger,
        formState:{errors}
    } = useFormContext();
 
    const handleNext = async () => {
        const valid = await trigger(["firstName","lastName","email"])
        if(valid) nextStep()
    }

    return (
        <>
          <div className="step-holder">
            <h1>Korak 1</h1>

            <div className="form-holder">
                <div className="input-holder">
                    <input
                    placeholder="Unesite svoje ime"
                    {...register("firstName",InputValidate)}
                    />
                    {errors.firstName && <p>{errors.firstName.message}</p>}
                </div>

                <div className="input-holder">
                    <input
                    placeholder="Unesite svoje Prezime"
                    {...register("lastName",InputValidate)}
                    />
                    {errors.lastName && <p>{errors.lastName.message}</p>}
                </div>

                <div className="input-holder">
                    <input
                    placeholder="Unesite vas email"
                    {...register("email",EmailValidator)}
                    />
                    {errors.email && <p>{errors.email.message}</p>}
                </div>  

                
            </div>
            <div className="btn-holder">
                <button type="button" onClick={handleNext}> Sledeci korak</button>
            </div>
          </div>
        </>
    )
}