import React, { useState } from 'react'
import Avatar from '@/components/icons/Avatar'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import MessageField from '@/components/ui/MessageField'
import Radio from '@/components/ui/Radio'
import Radiobullet from '@/components/ui/RadioBullet'
export default function Change_email()  {
  const [form, setForm] = useState({
    currentEmail: "",
    newEmail: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    currentEmail: "",
    newEmail: "",
    confirmPassword: "",
  });

  // Handle input change
  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" })); // reset error
  };

  // Simple email validation regex
  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;
    const newErrors = { currentEmail: "", newEmail: "", confirmPassword: "" };

    if (!form.currentEmail) {
      newErrors.currentEmail = "Current email is required";
      hasError = true;
    } else if (!isValidEmail(form.currentEmail)) {
      newErrors.currentEmail = "Invalid email address";
      hasError = true;
    }

    if (!form.newEmail) {
      newErrors.newEmail = "New email is required";
      hasError = true;
    } else if (!isValidEmail(form.newEmail)) {
      newErrors.newEmail = "Invalid email address";
      hasError = true;
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Password is required";
      hasError = true;
    }

    setErrors(newErrors);
    if (hasError) return;

    // Connect to backend API to update email
    console.log("Email change data:", form);
    alert("Email updated successfully!");

    // Reset form
    setForm({ currentEmail: "", newEmail: "", confirmPassword: "" });
  };
  return (
    <div className="profile_settings rounded-lg bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] mt-[24px] rounded-lg flex flex-col gap-6 md:mt-0">
                      <h1 className='heading-h5 p-4 border-b border-[var(--color-Border-border-primary)] text-[var(--color-Text-primary)]'>Change email address</h1>
                      <div className="profile flex flex-col gap-6 px-4 pb-6">
                        <h1 className='large-bold text-[var(--color-Text-primary)] '>Set a new email address for your account</h1>
                  
                        <div className="form flex flex-col gap-6" >
                        <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
                       
                        <InputField type='email' label='Current email address' placeholder='tahsankhan380@gmail.com'   className='medium-regular text-[var(--color-Text-secondary)]' value={form.currentEmail}
            onChange={(e) => handleChange("currentEmail", e.target.value)}
            error={!!errors.currentEmail}
            helperText={errors.currentEmail} />
                        <InputField type='email' label='New email address' placeholder='Enter new email address' className='medium-regular text-[var(--color-Text-secondary)]'  value={form.newEmail}
            onChange={(e) => handleChange("newEmail", e.target.value)}
            error={!!errors.newEmail}
            helperText={errors.newEmail}/>
                          <InputField type='password' label='New email address password' placeholder='Re-enter new password' className='medium-regular text-[var(--color-Text-secondary)]'  value={form.confirmPassword}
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

