import { useState } from 'react'
import userIcon from './assets/user-icon.jpg'
import './index.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash, faLock } from '@fortawesome/free-solid-svg-icons';

function App() {
  const [showpassword, setShowPassword] = useState(false);
  const [staySignedIn, setStaySignedIn] = useState(false);

  return (
    <div className='md:w-[32rem] sm:w-[90%] h-[27rem] bg-white p-[3rem] rounded-xl'>
      <div className=' w-full h-full flex gap-3 flex-col'>
        <h1 className='text-xl md:text-2xl font-bold text-primary'>Enter Your Password</h1>

        <div className='flex items-center gap-4'>
          <img src={userIcon} className='w-[5rem] h-[5rem] rounded-full'/>

          <div>
            <p className='text-xs md:text-sm font-medium text-primary'>Business Account</p>
            <p className='text-sm md:text-md font-bold text-primary'>Day One Codes</p>
          </div>
        </div>

        <form>
          <label className="text-sm font-medium text-primary" htmlFor="password">Password</label>

          <div className='flex'>
            <input id='password' type={`${showpassword? 'text' : 'password'}`} className='border-2 border-primary rounded-sm w-100% md:w-[90%] p-[0.5rem]'/>
            <FontAwesomeIcon icon={ showpassword? faEye :faEyeSlash} className='ml-[0.5rem] mt-[0.7rem] cursor-pointer text-primary' onClick={() => {setShowPassword(!showpassword)}}/>
          </div>
        </form>

        <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0 w-[90%]'>
          <div className='flex items-center gap-[3px]' onClick={() => setStaySignedIn(!staySignedIn)}>
              <div className={`p-[0.2rem] border border-primary rounded-xl cursor-pointer w-[2.5rem]`}>
                 <div className={`text-sm bg-primary w-[1rem] h-[1rem] rounded-full transition-all duration-200 ease-in-out ${staySignedIn? 'translate-x-0' : 'translate-x-full'}`}>
                     
                  </div>
              </div>

              <p className='text-sm font-medium text-primary'>Stay signed in</p>                                                                        
          </div>

          <button className='text-sm font-medium bg-primary text-white px-[1.5rem] py-[0.5rem] rounded-sm'>
              Continue
          </button>
        </div>

        <div>
          <a className='text-sm font-medium text-primary border-primary border-b-2'>
            Reset Password
          </a>
        </div>
      </div>
    </div>
  )
}

export default App
