import {useEffect, useRef, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {motion} from 'framer-motion';
import {useAuthStore} from '../Store/authStore';
import toast from 'react-hot-toast';
import { Loader } from 'lucide-react';


const EmailVerificationPage = () => {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  
  const {error, isLoading, verifyEmail} = useAuthStore(); 


    const handleChange = (index, value) => {
      const newCode = [...code];

      newCode[index] = value;
        setCode(newCode);

        //move focus to the next input field if value is entered 
        if(value && index < 5) {
          inputRefs.current[index +1].focus();
        }
    }

    const handlePaste = (index, e) => {
      e.preventDefault();

      const pastedData = e.clipboardData.getData("text").replace(/[^0-9]/g, "");
      const pasted = pastedData.slice(0, 6).split("");

      const newCode = [...code];

      for(let i = 0; i < 6; i++) {
        newCode[i] = pasted[i] || "";
      }

      setCode(newCode);

      // focus last filled or last box
      const lastIndex= pasted.length >= 6 ? 5 : pasted.length;
      inputRefs.current[lastIndex]?.focus();
    }
    const handleKeyDown = (index, e) => {
      if(e.key === "Backspace" && !code[index] && index > 0) {
        inputRefs.current[index-1].focus();
      }
    }

    const handleSubmit = async (e) => {
      e.preventDefault();
      const verificationCode = code.join("");
      toast.success("Email verified successfully");
      try {
        await verifyEmail(verificationCode);
        navigate("/");
        toast.success("Email verified successfully");
      } catch (error) {
        console.log(error);
      }
    }

    // Auto submit when all fields are filled
    useEffect(() => {
      if(code.every(digit => digit !== "")) {
        handleSubmit(new Event('submit'));
      }
    }, [code])

  return (
    <div className='max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl
    rounded-2xl overflow-hidden'>
        <motion.div 
        initial={{opacity: 0, y: -50}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5}}
        className='bg-gray-800 bg-opacity-50 backdrop-filter backdrop-filter-blur-xl 
        rounded-2xl shadow-2xl p-8 w-full max-w-md'
        >
           <h2 className='text-3xl font-bold mb-6 text-center bg-linear-to-r form-green-400
           to-emerald-500 text-transparent bg-clip-text'>
            Verify Your Email
           </h2>
           <p className='text-center text-gray-300 mb-6'>Enter the 6-digit code sent to you email address.</p>

           <form onSubmit={handleSubmit} className='space-y-6'>
            <div className='flex justify-between'>
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) =>(inputRefs.current[index] = el)}
                  type='text'
                  maxLength='6'
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={(e) => handlePaste(index, e)}
                  className='w-12 h-12 text-center text-2xl font-bold 
                  bg-gray-700 text-white border-2 border-gray-500
                  rounded-lg focus:border-green-500 focus:outline-none'
                />
              ))}
            </div>
            {error && <p className='text-red-500 text-center'>{error}</p>}
             <motion.button
            className="mt-5 w-full py-3 px-4 bg-linear-to-r from-gray-500
            to-emerald-600 text-white font-bold rounded-lg
            shadow-lg hover:from-green-500 hover:to-emerald-700 focus:outline-none
            focus:ring-2 focus:ring-green-500 focus:ring-offset-2
            focus:ring-offset-gray-900 transition duration-200"
            whileHover={{ sacle: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? <Loader className="w-6 h-6 animate-spin text-center mx-auto" /> : "Verify Email"}
          </motion.button>
           </form>

        </motion.div>
    </div>
  )
}

export default EmailVerificationPage