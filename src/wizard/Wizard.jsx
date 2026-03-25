import { FormProvider, useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion"
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import { useState } from "react";
import Success from "./Success";
import ProgressBar from "../components/ProgressBar";


export default function Wizard(){

    const methods = useForm({
        mode:"onTouched",
        defaultValues:{
            firstName:"",
            lastName:"",
            email:"",
            jobDescription:"",
            experience:"",
            portfolio:"",
            gender:"",
            position:""
        }
    })

    const[step,setStep] = useState(1);
    const [direction,setDirection] = useState(1);
    const[submittedData,setSubmittedData] = useState(null);

    const nextStep = () => {
        setDirection(1);
        setStep((s) => s + 1);
    }

    const prevStep = () => {
        setDirection(-1);
        setStep((s) => s - 1);
    }

    const onSubmit = (data) =>{
       setSubmittedData(data); 
       console.log(data);
       setStep(4);
    }

    const variants = {
        enter: (scale) => ({
        opacity: 0,
        scale:0.50
        }),
        center: {
        opacity: 1,
        scale:1
        },
        exit: (scale) => ({
        opacity: 0
        })
    }
    const totalSteps = 3;
    return (

        <div className="form-wrapper">
            <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(onSubmit)}>
                <ProgressBar step={step} totalSteps={totalSteps}/>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.3 }}            
                    >
                        {step === 1 && <Step1 nextStep={nextStep}/>}
                        {step === 2 && <Step2 nextStep={nextStep} prevStep={prevStep}/>}
                        {step === 3 && <Step3 prevStep={prevStep}/>}
                        {step === 4 && <Success data={submittedData}/>}
                    </motion.div>

                </AnimatePresence>


                </form>
            </FormProvider>
        </div>

    )
}