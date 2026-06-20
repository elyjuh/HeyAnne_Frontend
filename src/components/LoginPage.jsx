import { useState } from 'react';
import { TextField, InputAdornment, IconButton } from '@mui/material';
import { Icon } from '@iconify/react';
import logoImg from '../assets/images/HeyAnne Logo.svg';

export default function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      // Pass the user's name derived from email prefix for display
      const displayName = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      onLoginSuccess?.({ email, displayName });
    }
  };

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  return (
    <div className="login-container flex flex-col md:flex-row h-screen w-screen overflow-hidden md:overflow-hidden overflow-y-auto">
      <div 
        style={{ background: 'linear-gradient(-41deg, #FFFFFF 0%, #CCF1A2 27%, #CCF1A2 68%, #FFFFFF 100%)' }}
        className="flex-none md:flex-[1.1] flex flex-col p-10 md:p-[5.5%] md:pl-[6.5%] min-h-[40vh] md:min-h-screen relative"
      >
        <div className="flex items-center z-10">
          <img src={logoImg} alt="HeyAnne Logo" className="h-16 w-auto object-contain" />
        </div>

        <div className="my-auto max-w-[580px] z-10">
          <h1 className="font-sf font-medium text-[#1D372B] text-3xl md:text-[3.5rem] leading-[1.15] mb-6 md:mb-10 tracking-tight whitespace-pre-line">
            Celebrate Your{"\n"}Blooming Businesses{"\n"}Now.
          </h1>
          <p className="font-sf font-normal text-[#1D372B] text-base md:text-[1.1rem] leading-relaxed opacity-85 max-w-[480px] whitespace-pre-line">
            Centralize your blooming business in one platform{"\n"}with HeyAnne. Let your employees handle the{"\n"}work efficiently!
          </p>
        </div>
      </div>

      {/* Right Column - Login Form */}
      <div className="flex-none md:flex-[0.9] flex items-center justify-center p-10 md:p-16 bg-[#FAFAFA] min-h-[60vh] md:min-h-screen">
        <div className="w-full max-w-[420px] flex flex-col">
          <h2 className="font-sf font-semibold text-[1.75rem] text-black mb-10 text-left">
            Login
          </h2>
          
          <form className="flex flex-col gap-6" onSubmit={handleLogin}>
            <TextField
              id="outlined-basic-email"
              label="Email"
              variant="outlined"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full"
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                input: {
                  className: "font-sf",
                }
              }}
              placeholder="Enter your email"
            />

            <TextField
              id="outlined-basic-password"
              label="Password"
              variant="outlined"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full"
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
                input: {
                  className: "font-sf",
                  endAdornment: (
                    <InputAdornment position="end" sx={{ marginRight: '16px' }}>
                      <IconButton
                        id="password-toggle-button"
                        aria-label="toggle password visibility"
                        onClick={handleTogglePassword}
                        edge="end"
                        className="text-[#707070] hover:text-[#1D372B] hover:bg-black/5 transition-all p-2 rounded-full"
                      >
                        <Icon
                          icon={showPassword ? "solar:eye-closed-outline" : "solar:eye-outline"}
                          width="24"
                          height="24"
                        />
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              placeholder="Enter your password"
            />

            <button
              id="login-submit-button"
              type="submit"
              disabled={!isFormValid}
              style={{
                fontVariationSettings: '"wdth" 125',
              }}
              className="w-full mt-6 bg-[#1D372B] hover:bg-[#28493a] text-white font-sf font-medium py-4 px-6 rounded-[10px] text-[1.2rem] uppercase transition-all duration-300 disabled:bg-[#1D372B]/45 disabled:text-white/60 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <span style={{ display: 'inline-block', transform: 'scaleX(1.22)', transformOrigin: 'center' }}>
                LOGIN NOW
              </span>
            </button>
          </form>
        </div>
      </div>
      
    </div>
  );
}
