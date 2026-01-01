'use client';
import React,{useEffect, useRef, useState} from 'react'
import Avatar from '@/components/icons/Avatar'
import Button from '@/components/ui/Button'
import InputField from '@/components/ui/InputField'
import MessageField from '@/components/ui/MessageField'
export default function Profile() {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [userId, setUserId] = useState<number | null>(null); // <-- store userId

    const handleButtonClick = () => {
      if(fileInputRef.current){
        fileInputRef.current.click();
      }
  };
  const [formData, setFormData] = useState({
  fullName:'',
  email: '',
  address:'' ,
  title: '',
  phone: '',
  description: "",
  avatarUrl: ""
});
 useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("accessToken");

      if (!token) throw new Error("No access token found");
        console.log(token)
      const res = await fetch("http://localhost:3001/auth/me", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` // send access token
        }
        // Remove credentials if using token auth
        // credentials: "include" 
      });

        if (!res.ok) throw new Error("Failed to fetch user");

        const data = await res.json();
        setUserId(data.user.id);
        console.log(userId)
        const resu = await fetch(`http://localhost:3001/users/${data.user.id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}` // send access token
          }
          // Remove credentials if using token auth
          // credentials: "include"
        })

        if (!resu.ok) throw new Error("Failed to fetch user");
        const datau = await resu.json();
        console.log("Yo",datau.profile)
        // Populate form with current user data
        setFormData({
          fullName:  datau.profile.fullName || '',
          email: datau.profile.email || '',
          address: datau.profile.address || '',
          title: datau.profile.title || '',
          phone: datau.profile.phone || '',
          description: datau.profile.description || '',
          avatarUrl: datau.profile.avatarUrl || ''
        });

        setPreview(datau.user.avatarUrl || null);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUser();
  }, []);
  
  console.log(formData)
const handleChange = (field: string, value: string) => {
  setFormData((prev) => ({ ...prev, [field]: value }));
};
const handleSubmit = async (e: React.FormEvent) => {
   e.preventDefault();

  try {
    const res = await fetch(`http://localhost:3001/users/${userId}/profile`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        

      },
      body: JSON.stringify(formData),
    });
console.log(res)
    if (res.ok) {
      alert("Profile updated!");
    } else {
      alert("Failed to update profile");
    }
  } catch (err) {
    console.error(err);
    alert("Error updating profile");
  }
};

const handleDiscard = () => {
  // Reset to default initial values
  setFormData({
    fullName: "Tahsan Khan",
    email: "tahsankhan380@gmail.com",
    address: "",
    title: "UI/UX Designer",
    phone: "01893521209",
    description: "",
    avatarUrl: ""
  });

  setPreview(null);
};

  
  const handleFileChange = async (e: any) => {
  const file = e.target.files[0];
  if (!file) return;

  if (!["image/png", "image/jpeg"].includes(file.type)) {
    alert("Only PNG or JPEG allowed");
    return;
  }

  // Show temporary preview
  const tempPreview = URL.createObjectURL(file);
  setPreview(tempPreview);

  // Upload file to backend
  const uploadData = new FormData();
  uploadData.append("file", file);

  try {
    const res = await fetch(`http://localhost:3001/users/${userId}/upload-avatar`, {
      method: "POST",
      body: uploadData,
    });

    const data = await res.json();

    if (data.url) {
      // Replace temporary preview with Cloudinary URL
      setPreview(data.url);

      // Update formData
      setFormData((prev) => ({ ...prev, avatarUrl: data.url }));
    } else {
      alert("Upload failed");
    }
  } catch (error) {
    console.error(error);
    alert("Image upload error");
  }
};
  return (
            <div className="profile_settings rounded-lg bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] mt-[24px] md:mt-0 rounded-lg flex flex-col gap-6">
              <h1 className='heading-h5 p-4 border-b border-[var(--color-Border-border-primary)] text-[var(--color-Text-primary)]'>Profile Settings</h1>
              <div className="profile flex flex-col gap-6 px-4 pb-6">
                <h1 className='large-bold text-[var(--color-Text-primary)] '>Your Profile</h1>
                <div className="upload flex gap-5">
                  <div>
                  {preview ? (
                    <img
                      src={preview}
                      alt="Profile"
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  ) : (
                    <Avatar />
                  )}
                </div>
                  <div className="upload_content">
                    <h1 className='large-medium mb-1 text-[var(--color-Text-primary)]'>Upload Image</h1>
                    <p className='small-regular text-[var(--color-Text-secondary)]'>Min 400x400px, PNG or JPEG</p>
                    <div className="w-[108px]">
                      <Button label='Upload' variant='secondary' size='Small' className='!mt-[12px]' onClick={handleButtonClick}/>
                       <input
        type="file"
        accept="image/png, image/jpeg"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
                    </div>
                  </div>
                </div>
                <div className="form flex flex-col gap-6" >
                <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                <InputField type='text' label='Full Name'  className='medium-regular text-[var(--color-Text-secondary)]'  value={formData.fullName}
  onChange={(e) => handleChange("fullName", e.target.value)} />
                <InputField type='email' label='Email address'  className='medium-regular text-[var(--color-Text-secondary)]' value={formData.email}
  onChange={(e) => handleChange("email", e.target.value)}/>
                <MessageField label='Address' className='medium-regular ' placeholder='Enter your full address here...' value={formData.address}
  onChange={(e) => handleChange("address", e.target.value)} /> 
                <InputField type='text' label='Students Title'  className='medium-regular text-[var(--color-Text-secondary)]' value={formData.title}
  onChange={(e) => handleChange("title", e.target.value)}/> 
                <InputField type='text' label='Phone Number'  className='medium-regular text-[var(--color-Text-secondary)]' value={formData.phone}
  onChange={(e) => handleChange("phone", e.target.value)}/>
                <MessageField label='Description' className='medium-regular ' placeholder='Describe yourself' value={formData.description}
  onChange={(e) => handleChange("description", e.target.value)}/> 
                <div className="buttons lg:w-[310px] lg:flex lg:flex-row lg:gap-3">
                  <Button label='Discard' variant='secondary' className='!mt-[0px]'  onClick={handleDiscard}/>
                  <Button label='Apply Changes' variant='primary' className='!mt-[12px] lg:!mt-[0px]' />
                </div>
                </form>
                
              </div>
              </div>
              
            </div>
  )
}

