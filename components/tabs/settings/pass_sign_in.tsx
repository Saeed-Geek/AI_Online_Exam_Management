import React, { useState } from 'react'
import Avatar from '@/components/icons/Avatar'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import MessageField from '@/components/ui/MessageField'
import Radio from '@/components/ui/Radio'
import Radiobullet from '@/components/ui/RadioBullet'
const Pass_sign_in = () => {
    // State for the password fields
  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    current: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Handle input change
  const handleChange = (field: string, value: string) => {
    setPasswords((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" })); // reset error on change
  };

  // Form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;
    const newErrors = { current: "", newPassword: "", confirmPassword: "" };

    // Simple validations
    if (!passwords.current) {
      newErrors.current = "Current password is required";
      hasError = true;
    }
    if (!passwords.newPassword) {
      newErrors.newPassword = "New password is required";
      hasError = true;
    }
    if (passwords.newPassword.length > 0 && passwords.newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
      hasError = true;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      hasError = true;
    }

    setErrors(newErrors);

    if (hasError) return;

    // Here you can connect to your backend API
    console.log("Password change data:", passwords);

    alert("Password changed successfully!");

    // Reset fields
    setPasswords({ current: "", newPassword: "", confirmPassword: "" });
  };
  return (
     <div className="profile_settings rounded-lg bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] mt-[24px] rounded-lg flex flex-col gap-6 md:mt-0">
                  <h1 className='heading-h5 p-4 border-b border-[var(--color-Border-border-primary)] text-[var(--color-Text-primary)]'>Password and sign in</h1>
                  <div className="profile flex flex-col gap-6 px-4 pb-6">
                    <h1 className='large-bold text-[var(--color-Text-primary)] '>Set a new password for your account</h1>
              
                    <div className="form flex flex-col gap-6" >
                    <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
                   
                    <InputField type='password' placeholder='Current password'   className='medium-regular text-[var(--color-Text-secondary)]' 
                    value={passwords.current}
            onChange={(e) => handleChange("current", e.target.value)}
            error={!!errors.current}
            helperText={errors.current}
                    />
                    <InputField type='password'  placeholder='New password' className='medium-regular text-[var(--color-Text-secondary)]'   value={passwords.newPassword}
            onChange={(e) => handleChange("newPassword", e.target.value)}
            error={!!errors.newPassword}
            helperText={errors.newPassword}/>
                    <InputField type='password'  placeholder='Re-enter new password' className='medium-regular text-[var(--color-Text-secondary)]'  value={passwords.confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword} />

                    <div className="w-36">
                        <Button label='Save' variant='primary' className='!mt-[0px]'/>
                    </div>                    
                    </form>
                                    
 
                  </div>
                  </div>
                  
                </div>
  )
}

export default Pass_sign_in
