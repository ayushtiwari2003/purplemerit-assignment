import React,{useEffect,useRef,useState} from 'react';

const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const initials=n=>n.split(' ').map(x=>x[0]).slice(0,2).join('');
const Avatar=({name,size=44,src,color})=>src?<img className="avatar" style={{width:size,height:size}} src={src} alt={name}/>:<span className="avatar initials" style={{width:size,height:size,background:color||'linear-gradient(135deg,#5B2EE5,#B794FF)',fontSize:size*.36}} aria-hidden="true">{initials(name)}</span>;
const Eye=({show,onClick})=> <button type="button" className="eye" onClick={onClick} aria-label={show?'Hide password':'Show password'}>{show?'🙈':'👁'}</button>;
const Logo=({size=44})=><span className="checkerLogo" style={{width:size,height:size}} aria-hidden="true"/>;

const REQUESTS=[
 {id:'priya',name:'Priya Sharma',type:'Video',duration:'30 min',price:'₹1,500',handle:'@priya.wellness',meta:'First-time booking',respond:'Respond in 22h',when:'Thu, Oct 8 · 4:00–4:30 PM',color:'linear-gradient(135deg,#F59E0B,#EF4444)',message:'Hi Aanya! I would love your feedback on my portfolio and how to price my first brand deal.'},
 {id:'rohan',name:'Rohan Mehta',type:'Voice',duration:'15 min',price:'₹800',handle:'@rohan.lifts',meta:'Booked 2 calls before',respond:'Respond in 40h',when:'Fri, Oct 9 · 11:00–11:15 AM',color:'linear-gradient(135deg,#16A34A,#0EA5E9)',message:'Need help planning my first product launch and content calendar.'},
];
const UPCOMING=[
 {id:'kabir',day:'TODAY',date:'5',name:'Kabir Singh',time:'4:00–4:30 PM',type:'Video',duration:'30 min',price:'₹1,500',starts:'Starts in 8 min',join:true,color:'linear-gradient(135deg,#111827,#6B7280)'},
 {id:'ananya',day:'WED',date:'7',name:'Ananya Rao',time:'6:00–6:15 PM',type:'Voice',duration:'15 min',price:'₹800',color:'linear-gradient(135deg,#0EA5E9,#5B2EE5)'},
 {id:'meera',day:'SAT',date:'10',name:'Meera Iyer',time:'12:00–12:30 PM',type:'Video',duration:'30 min',price:'₹1,500',color:'linear-gradient(135deg,#EC4899,#5B2EE5)'},
];

export default function App(){
 const hash=window.location.hash;
 const [screen,setScreen]=useState(hash.includes('calls')?'calls':hash.includes('availability')?'availability':hash.includes('bookings')?'intro':'landing');
 const [modal,setModal]=useState(null);
 const [email,setEmail]=useState(''); const [emailErr,setEmailErr]=useState('');
 const [password,setPassword]=useState(''); const [showPw,setShowPw]=useState(false); const [pwErr,setPwErr]=useState('');
 const [phone,setPhone]=useState(''); const [otp,setOtp]=useState(['4','8','2','9','1','6']); const [otpErr,setOtpErr]=useState(''); const [timer,setTimer]=useState(30);
 const [toasts,setToasts]=useState([]);
 const [profile,setProfile]=useState({first:'Aanya',last:'Kapoor',username:'aanya',photo:''});
 const [photoErr,setPhotoErr]=useState(''); const [crop,setCrop]=useState(false); const [zoom,setZoom]=useState(1.2);
 const [uploadFail,setUploadFail]=useState(false); const [takenDemo,setTakenDemo]=useState(false);
 const fileRef=useRef();
 const [theme,setTheme]=useState('Purple'); const [font,setFont]=useState('Geist');
 const toast=(msg,action=null)=>{const id=Date.now()+Math.random();setToasts(t=>[...t,{id,msg,action}]);setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),7000)};
 useEffect(()=>{if(modal!=='otp'||timer<=0)return;const i=setInterval(()=>setTimer(t=>t-1),1000);return()=>clearInterval(i)},[modal,timer]);

 // Availability
 const [hours,setHours]=useState(DAYS.map((d,i)=>({day:d,on:i<5,slots:i<5?[{from:'9:00 AM',to:'12:00 PM'},{from:'2:00 PM',to:'5:00 PM'}]:[]})));
 const [dirty,setDirty]=useState(false); const [saving,setSaving]=useState(false);
 const [copyFrom,setCopyFrom]=useState(null); const [copyTo,setCopyTo]=useState([1,2,3,4]);
 const [addFor,setAddFor]=useState(null); const [addStart,setAddStart]=useState('7:00 PM');
 const [unavail,setUnavail]=useState([]); const [unavailModal,setUnavailModal]=useState(false); const [selDays,setSelDays]=useState([15,16,17,18]);
 const [barter,setBarter]=useState(false); const [availTab,setAvailTab]=useState('Availability'); const [prices,setPrices]=useState({voice:800,video:1500});
 const [guard,setGuard]=useState(null);
 const markDirty=()=>setDirty(true);

 // Calls
 const [requests,setRequests]=useState(REQUESTS); const [detail,setDetail]=useState(null);
 const [decline,setDecline]=useState(null); const [declineReason,setDeclineReason]=useState('');
 const [nextVariant,setNextVariant]=useState('8min'); const [notif,setNotif]=useState(true); const [liveNotif,setLiveNotif]=useState(true);
 const [moreMenu,setMoreMenu]=useState(null);

 const validEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
 const continueEmail=()=>{if(!validEmail(email)){setEmailErr('⚠ Please enter a valid email address.');return}setEmailErr('');setPassword('');setPwErr('');setModal(email.trim().toLowerCase()==='aanya@example.com'?'welcome':'create')};
 const signIn=()=>{if(password==='wrong'){setPwErr('⚠ Incorrect password. Try again or reset it.');return}setModal(null);setScreen('intro');toast('✓ Welcome back, Aanya!')};
 const createAccount=()=>{const ok=password.length>=8&&/[A-Za-z]/.test(password)&&/\d/.test(password)&&/[^A-Za-z0-9]/.test(password);
   if(!ok){setPwErr('⚠ Password must be 8+ characters and include a letter, a number, and a symbol.');return}
   setModal(null);setScreen('profile');toast('✓ Account created — complete your profile')};
 const sendOtp=()=>{if(phone.replace(/\D/g,'').length!==10)return;setOtp(['4','8','2','9','1','6']);setOtpErr('');setTimer(30);setModal('otp')};
 const verifyOtp=()=>{if(otp.join('')!=='482916'){setOtpErr("⚠ That code didn't match. Try again.");return}setModal(null);setScreen('profile');toast('✓ Phone verified')};

 const onPhoto=e=>{const f=e.target.files?.[0];if(!f)return;
   if(f.name.toLowerCase().includes('fail')){setUploadFail(true);return}
   if(!['image/png','image/jpeg','image/jpg'].includes(f.type)||f.size>5*1024*1024){setPhotoErr('⚠ This file is too large. Please use a PNG or JPG under 5MB.');return}
   const r=new FileReader();r.onload=()=>{setProfile(p=>({...p,photo:r.result}));setPhotoErr('');setCrop(true)};r.onerror=()=>setUploadFail(true);r.readAsDataURL(f)};
 const demoPhoto=()=>{setProfile(p=>({...p,photo:'data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B2EE5"/><stop offset="1" stop-color="#EC4899"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><text x="100" y="122" font-size="72" font-family="Arial" fill="white" text-anchor="middle">A</text></svg>')}));setPhotoErr('')};
 const usernameTaken=takenDemo;
 const continueProfile=()=>{if(!profile.photo){setPhotoErr('⚠ A profile photo is required');return}if(usernameTaken)return;setScreen('website')};

 const navigate=target=>{if(screen==='availability'&&dirty&&target!==screen){setGuard(target);return}setScreen(target)};
 const saveAvail=()=>{setSaving(true);setTimeout(()=>{setSaving(false);setDirty(false);toast('✓ Availability saved · Your booked calls stay as they are')},1100)};
 const copyLink=async()=>{try{await navigator.clipboard.writeText('https://creators.link/aisha')}catch{}toast('✓ Booking page link copied')};
 const acceptReq=r=>{setRequests(rs=>rs.filter(x=>x.id!==r.id));setDetail(null);toast(`✓ Request accepted · ${r.name.split(' ')[0]} is confirmed`)};
 const doDecline=()=>{const r=decline;setRequests(rs=>rs.filter(x=>x.id!==r.id));setDecline(null);setDetail(null);
   toast(`✓ Request declined · ${r.name.split(' ')[0]} is refunded ${r.price}`,{label:'Undo',fn:()=>setRequests(rs=>[...rs,r].sort((a,b)=>REQUESTS.findIndex(x=>x.id===a.id)-REQUESTS.findIndex(x=>x.id===b.id)))})};

 /* ---------- Auth modal ---------- */
 const Chip=()=> <div className="emailChip"><Avatar name="Aanya Kapoor" size={28}/> {email} <button className="link" onClick={()=>setModal('auth')}>Edit</button></div>;
 const ModalShell=({title,sub,back,children,logo=true})=>(
  <div className="overlay" role="dialog" aria-modal="true" aria-label={title} onClick={e=>e.target.classList.contains('overlay')&&setModal(null)}>
   <div className="modal authModal">
    {back&&<button className="iconBtn back" onClick={()=>setModal(back)} aria-label="Back">←</button>}
    <button className="iconBtn close" onClick={()=>setModal(null)} aria-label="Close">✕</button>
    {logo&&<Logo/>}<h2>{title}</h2>{sub&&<p className="muted center">{sub}</p>}{children}
   </div></div>);

 const authModal=()=>{
  if(!modal)return null;
  if(modal==='auth')return <ModalShell title="Welcome to Creators.app" sub="Please sign in or sign up below.">
    <div className="labelRow"><label htmlFor="email">Email</label><button className="link" onClick={()=>{setModal('phone')}}>📱 Use Mobile Number</button></div>
    <input id="email" autoFocus type="email" placeholder="you@email.com" value={email} className={`textInput ${emailErr?'err':''}`} onChange={e=>{setEmail(e.target.value);setEmailErr('')}} onKeyDown={e=>e.key==='Enter'&&email&&continueEmail()}/>
    {emailErr&&<p className="error" role="alert">{emailErr}</p>}
    <button className="btn dark full" disabled={!email.trim()} onClick={continueEmail}>Continue with Email</button>
    <div className="divider"><span>or</span></div>
    <button className="btn outline full" onClick={()=>{setEmail('aanya@example.com');setModal(null);setScreen('profile');toast('✓ Signed in with Google (demo)')}}><b className="g">G</b> Sign in with Google</button>
    <button className="btn outline full" onClick={()=>{setEmail('aanya@example.com');setModal(null);setScreen('profile');toast('✓ Signed in with Apple (demo)')}}> Sign in with Apple</button>
    <p className="caption center">Demo: <button className="link" onClick={()=>setEmail('aanya@example.com')}>aanya@example.com</button> existing · <button className="link" onClick={()=>setEmail('new.creator@example.com')}>new.creator@example.com</button> new · <button className="link" onClick={()=>setEmail('aanya.kapoor')}>aanya.kapoor</button> invalid</p>
  </ModalShell>;
  if(modal==='create')return <ModalShell title="Create a password" sub="You're creating a new Creators.app account." back="auth">
    <Chip/>
    <label>Password<span className="pwWrap"><input autoFocus type={showPw?'text':'password'} placeholder="Enter your password" value={password} className={pwErr?'err':''} onChange={e=>{setPassword(e.target.value);setPwErr('')}}/><Eye show={showPw} onClick={()=>setShowPw(!showPw)}/></span></label>
    <p className="caption">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>
    {pwErr&&<p className="error" role="alert">{pwErr}</p>}
    <button className="btn dark full" disabled={!password} onClick={createAccount}>Create Account</button>
    <p className="caption center">Demo: <button className="link" onClick={()=>setPassword('weak123')}>weak123</button> shows the weak-password error.</p>
  </ModalShell>;
  if(modal==='welcome')return <ModalShell title="Enter your password" sub="Welcome back! Enter your password to continue." back="auth">
    <Chip/>
    <label>Password<span className="pwWrap"><input autoFocus type={showPw?'text':'password'} placeholder="Enter your password" value={password} className={pwErr?'err':''} onChange={e=>{setPassword(e.target.value);setPwErr('')}} onKeyDown={e=>e.key==='Enter'&&password&&signIn()}/><Eye show={showPw} onClick={()=>setShowPw(!showPw)}/></span></label>
    {pwErr&&<p className="error" role="alert">{pwErr}</p>}
    <button className="link rightLink" onClick={()=>{setPwErr('');setModal('reset')}}>Forgot password?</button>
    <button className="btn dark full" disabled={!password} onClick={signIn}>Log In</button>
    <p className="caption center">Demo: password “wrong” shows the incorrect-password error.</p>
  </ModalShell>;
  if(modal==='reset')return <ModalShell title="Reset your password" sub="We'll send a reset link to the email above." back="welcome">
    <Chip/>
    <button className="btn dark full" onClick={()=>setModal('inbox')}>Send Reset Link</button>
  </ModalShell>;
  if(modal==='inbox')return <ModalShell title="Check your inbox" sub={`We've sent a password reset link to ${email||'aanya@example.com'}.`}>
    <button className="btn dark full" onClick={()=>setModal('welcome')}>Back to Log In</button>
    <p className="caption center">Didn't get it? <button className="link" onClick={()=>toast('✓ Reset link resent')}>Resend link</button></p>
  </ModalShell>;
  if(modal==='phone')return <ModalShell title="Welcome to Creators.app" sub="Please sign in or sign up below." back="auth">
    <div className="labelRow"><label htmlFor="phone">Mobile Number</label><button className="link" onClick={()=>setModal('auth')}>✉ Use Email</button></div>
    <span className="phoneWrap"><span className="prefix">+91</span><input id="phone" autoFocus inputMode="numeric" placeholder="00000 00000" maxLength={11} value={phone} onChange={e=>setPhone(e.target.value.replace(/[^\d ]/g,''))}/></span>
    {phone&&phone.replace(/\D/g,'').length!==10&&<p className="error">⚠ Enter a valid 10-digit mobile number.</p>}
    <button className="btn dark full" disabled={phone.replace(/\D/g,'').length!==10} onClick={sendOtp}>Send Code</button>
    <p className="caption center">Demo: <button className="link" onClick={()=>setPhone('98765 43210')}>98765 43210</button></p>
  </ModalShell>;
  if(modal==='otp')return <ModalShell title="Enter the code" sub={`We sent a 6-digit code to +91 ${phone||'98765 43210'}.`} back="phone">
    <div className="otpRow">{otp.map((d,i)=><input key={i} aria-label={`Digit ${i+1}`} inputMode="numeric" maxLength={1} value={d} className={otpErr?'err':''}
      onChange={e=>{const v=e.target.value.replace(/\D/g,'');const n=[...otp];n[i]=v;setOtp(n);setOtpErr('');if(v&&i<5)e.target.nextElementSibling?.focus()}}
      onKeyDown={e=>{if(e.key==='Backspace'&&!otp[i]&&i>0)e.target.previousElementSibling?.focus()}}/>)}</div>
    {otpErr&&<p className="error center" role="alert">{otpErr}</p>}
    <button className="btn dark full" disabled={otp.join('').length!==6} onClick={verifyOtp}>Verify</button>
    <p className="caption center">{timer>0?<>Didn't get a code? Resend in 00:{String(timer).padStart(2,'0')}</>:<>Didn't get a code? <button className="link" onClick={()=>{setTimer(30);toast('✓ New code sent')}}>Resend</button></>}</p>
  </ModalShell>;
  return null;
 };

 /* ---------- Landing (lo-fi dummy, as in Figma) ---------- */
 if(screen==='landing')return <div className="landing">
   <header className="nav"><span className="brand"><span className="blackSquare"/> Creators.app</span>
   <nav>{['Nav1','Nav2','Nav3','Nav4'].map(n=><button key={n} className="navLink">{n}</button>)}</nav>
   <div className="navBtns"><button className="btn ghost" onClick={()=>setModal('auth')}>Sign In</button><button className="btn dark" onClick={()=>setModal('auth')}>Join as a Creator</button></div></header>
   <main className="hero"><div><p className="eyebrow">PLACEHOLDER EYEBROW TEXT</p><h1>Lo-Fi Dummy Headline Goes Here</h1>
   <div className="row"><button className="btn dark big" onClick={()=>setModal('auth')}>Get Started</button><button className="btn outline big">Learn More</button></div></div>
   <div className="imagePlaceholder" aria-hidden="true">IMAGE PLACEHOLDER</div></main>
   {authModal()}<Toasts toasts={toasts}/>
 </div>;

 /* ---------- Profile ---------- */
 if(screen==='profile')return <div className="centerPage"><div className="card formCard">
   <Logo/><h1 className="center">Complete your profile</h1><p className="muted center">This is how fans will see you.</p>
   <div className="photoCenter">
     <button className="photoBtn" onClick={()=>profile.photo?setCrop(true):fileRef.current.click()} aria-label="Upload photo">
       {profile.photo?<img src={profile.photo} alt="Profile preview" style={{transform:`scale(${zoom})`}}/>:<span>＋</span>}
       <span className="photoBadge">📷</span></button>
     {profile.photo
       ?<button className="link block" onClick={()=>fileRef.current.click()}>Replace Photo</button>
       :<><button className="btn outline" onClick={()=>fileRef.current.click()}>Upload photo</button>
         <button className="link block" onClick={demoPhoto}>Use demo photo</button></>}
     <p className="caption">PNG or JPG, under 5MB · demo: a file named “fail…” shows upload-failed</p>
   </div>
   <input ref={fileRef} type="file" accept="image/png,image/jpeg" hidden onChange={onPhoto} aria-label="Choose profile photo"/>
   {photoErr&&<p className="error" role="alert">{photoErr}</p>}
   <div className="twoCol"><label>First Name<input value={profile.first} onChange={e=>setProfile({...profile,first:e.target.value})} placeholder="First name"/></label>
   <label>Last Name<input value={profile.last} onChange={e=>setProfile({...profile,last:e.target.value})} placeholder="Last name"/></label></div>
   <label>Username<input value={profile.username} className={usernameTaken?'err':''} onChange={e=>{setProfile({...profile,username:e.target.value.replace(/[^a-zA-Z0-9_.-]/g,'')});setTakenDemo(false)}} placeholder="Choose a username"/></label>
   <p className="caption">creators.app/{profile.username||'username'}</p>
   {usernameTaken&&<><p className="error" role="alert">⚠ This username is already taken. Try:</p>
     <div className="row wrap">{['aanya.kapoor','aanya_k','itsaanya'].map(u=><button key={u} className="chipBtn" onClick={()=>{setProfile({...profile,username:u});setTakenDemo(false)}}>{u}</button>)}</div></>}
   <p className="caption">Demo: <button className="link" onClick={()=>setTakenDemo(true)}>see username-taken state</button></p>
   <button className={`btn full big ${profile.photo?'purpleBtn':'dark'}`} onClick={continueProfile}>Continue</button>
   {crop&&<div className="overlay" role="dialog" aria-modal="true" aria-label="Crop your photo"><div className="modal">
     <h2>Crop your photo</h2><p className="muted center">For best results, use a PNG or JPG image at least 300 × 300px.</p>
     <div className="cropBox"><img src={profile.photo} alt="Crop preview" style={{transform:`scale(${zoom})`}}/></div>
     <label>Zoom<input type="range" min="1" max="2.5" step="0.1" value={zoom} onChange={e=>setZoom(+e.target.value)} aria-label="Zoom"/></label>
     <div className="row end"><button className="btn outline" onClick={()=>setCrop(false)}>Cancel</button>
     <button className="btn dark" onClick={()=>{setCrop(false);toast('✓ Photo saved')}}>Save Photo</button></div></div></div>}
   {uploadFail&&<div className="overlay" role="dialog" aria-modal="true" aria-label="Upload failed"><div className="modal">
     <div className="bigIcon">⚠</div><h2>Upload failed</h2><p className="muted center">Check your connection and try again.</p>
     <div className="row end"><button className="btn outline" onClick={()=>setUploadFail(false)}>Cancel</button>
     <button className="btn dark" onClick={()=>{setUploadFail(false);fileRef.current.click()}}>Try Again</button></div></div></div>}
   <Toasts toasts={toasts}/></div></div>;

 /* ---------- Website customize ---------- */
 if(screen==='website'){
  const colors=[['Purple','#5B2EE5'],['Charcoal','#2B2B2B'],['Orange','#F97316'],['Red','#DC2626']];
  const fonts=['Geist','Figtree','DM Sans','Urbanist'];
  const themeHex=colors.find(c=>c[0]===theme)[1];
  return <div className="websitePage">
   <h1>Here's your website</h1>
   <div className="websiteGrid">
    <section className="previewWrap"><p className="caption center">creators.app/{profile.username||'aanya'}</p>
     <div className="mayaPreview" style={{fontFamily:`${font}, system-ui, sans-serif`}}>
       <div className="mayaHero" style={{background:`linear-gradient(135deg,${themeHex},#B794FF)`}}>
         <Avatar name="Maya Chen" size={72}/><h2>Maya Chen</h2><p>Creator &amp; storyteller</p>
         <button className="btn whiteBtn" onClick={()=>toast('Fan booking flow starts here (demo)')}>Book a 1:1 call</button>
       </div></div></section>
    <section className="card">
     <p className="labelText">Color</p>
     <div className="swatchRow">{colors.map(([n,c])=><button key={n} aria-label={`Color ${n}`} aria-pressed={theme===n} className={`swatchWrap ${theme===n?'sel':''}`} onClick={()=>setTheme(n)}>
       <span className="swatch" style={{background:c}}/><small>{n}</small></button>)}</div>
     <p className="labelText">Font</p>
     <div className="fontGrid">{fonts.map(f=><button key={f} aria-pressed={font===f} className={`fontCard ${font===f?'sel':''}`} style={{fontFamily:`${f}, system-ui, sans-serif`}} onClick={()=>setFont(f)}>
       <span className="aa">Aa</span><small>{f}</small></button>)}</div>
     <button className="btn purpleBtn full big" onClick={()=>{setScreen('intro');toast('✓ Your website is published')}}>Complete Building the Website</button>
     <button className="btn grayBtn full big" onClick={()=>setScreen('intro')}>Skip to Dashboard</button>
    </section></div><Toasts toasts={toasts}/></div>;
 }

 /* ---------- Dashboard shell ---------- */
 const navItem=(label,icon,target,badge)=> <button key={label} className={`sideItem ${screen===target?'active':''}`} onClick={()=>navigate(target)}><span aria-hidden="true">{icon}</span> {label}{badge&&<span className="badge3">3</span>}</button>;
 const shell=content=> <div className="dash">
   <aside className="sidebar"><div className="brand"><span className="blackSquare"/> Creators.app</div>
     <p className="sideHead">YOUR WEBSITE</p>
     <button className="siteChip" onClick={()=>navigate('website')}><Avatar name="Aanya Kapoor" size={30}/> creators.app/aanya <span aria-hidden="true">›</span></button>
     <p className="sideHead">OVERVIEW</p>{navItem('Home','⌂','intro')}{navItem('Bookings','▦','calls')}{navItem('Messages','✉','messages')}{navItem('Analytics','↗','analytics')}
     <p className="sideHead">MAIN</p>{navItem('Brands & Work','◆','brands',true)}{navItem('DM Automation','⚡','automation')}{navItem('Scheduling Posts','◷','scheduling')}
     <p className="sideHead">MORE</p>{navItem('Wallet & Earnings','▣','wallet')}{navItem('Learn & Earn','◎','learn')}
     <div className="sideUser"><Avatar name="Karina Dang" size={34} color="#111"/><span><b>KD · Karina Dang</b><small>karinadang.design@gmai…</small></span><span aria-hidden="true">⇅</span></div>
   </aside>
   <main className="dashMain">{content}</main>
   <div className="floatPill"><span>Your booking page<br/><b>creators.link/aisha</b></span>
     <button className="btn outline small" onClick={copyLink}>Copy</button>
     <button className="btn dark small" onClick={()=>navigate('website')}>Open</button></div>
   {guard&&<div className="overlay" role="dialog" aria-modal="true" aria-label="Save changes to availability?"><div className="modal">
     <h2>Save changes to availability?</h2><p className="muted center">You have unsaved changes to your availability.</p>
     <div className="row end"><button className="btn outline" onClick={()=>{const t=guard;setGuard(null);setDirty(false);setScreen(t)}}>Discard</button>
     <button className="btn outline" onClick={()=>setGuard(null)}>Stay on Availability</button>
     <button className="btn dark" onClick={()=>{const t=guard;setGuard(null);saveAvail();setScreen(t)}}>Save availability</button></div></div></div>}
   <Toasts toasts={toasts}/></div>;

 /* ---------- Bookings first-time ---------- */
 if(screen==='intro')return shell(<>
   <h1>Bookings</h1><p className="lead">Get booked for 1:1 calls by fans and brands.</p>
   <section className="heroBlack">
     <div><p className="eyebrow light">BOOKINGS • 1:1 CALLS</p>
     <h2>Get paid for 1:1 calls with fans and brands</h2>
     <p>Fans book a time, pay upfront, and show up on video. You just show up — we handle scheduling, payments and reminders.</p>
     <button className="btn whiteBtn big" onClick={()=>navigate('availability')}>Set up bookings ↗</button>
     <p className="caption light">Takes about 3 minutes · No card needed</p></div>
     <div className="sampleCard"><div className="row"><Avatar name="Priya Sharma" size={40}/><span><b>Priya Sharma</b><br/><small>Video • 30 min • Thu 4:00 PM</small></span><b className="priceRight">₹1,500</b></div>
       <div className="row end"><button className="btn outline small" onClick={()=>navigate('calls')}>Decline</button>
       <button className="btn dark small" onClick={()=>navigate('calls')}>Accept</button></div>
       <span className="nikePill">Nike wants a collab call</span></div>
   </section>
   <p className="caption">0 of 2 done</p>
   <div className="checkGrid two">
     <section className="card"><span className="step">1</span><h3>Set your hours &amp; prices</h3>
       <p className="muted">Pick when you're available and what a call costs. Fans can only book inside these hours.</p>
       <button className="btn dark" onClick={()=>navigate('availability')}>Set hours &amp; prices</button></section>
     <section className="card"><span className="step">2</span><h3>Let AI take brand calls <span className="chip">Optional</span></h3>
       <p className="muted">Your AI agent talks to brands, negotiates the brief and books the call for you — you approve before anything is confirmed.</p>
       <button className="btn outline" onClick={()=>toast('✓ AI brand calls — setup coming in demo')}>Set up AI agent</button></section>
   </div>
   <button className="link" onClick={()=>navigate('calls')}>Already set up? View your bookings →</button></>);

 /* ---------- Availability ---------- */
 if(screen==='availability'){
   const slotLabel=s=>s.from==='2:00 PM'&&s.to==='5:00 PM'?'2:00–5:00 PM':`${s.from}–${s.to}`;
   return shell(<>
   <button className="link" onClick={()=>navigate('calls')}>‹ Bookings</button>
   <div className="pageHead"><div><h1>Availability</h1>
   <p className="muted">Set the hours fans can book you, and what each call costs. Changes apply to new bookings only.</p></div>
   <button className="btn dark" disabled={saving||!dirty} onClick={saveAvail}>{saving?'Saving…':'Save availability'}</button></div>
   <div className="tabs" role="tablist">{['Availability','Pricing'].map(t=><button key={t} role="tab" aria-selected={availTab===t} className={availTab===t?'tab active':'tab'} onClick={()=>setAvailTab(t)}>{t}</button>)}</div>
   {availTab==='Pricing'?<section className="card narrow"><h3>Pricing</h3>
     <p className="caption">No pricing inputs appear in the Figma design; this minimal tab is kept only so prices can be edited.</p>
     <label>Voice call · 15 min (₹)<input type="number" min="0" value={prices.voice} onChange={e=>{setPrices({...prices,voice:e.target.value});markDirty()}}/></label>
     <label>Video call · 30 min (₹)<input type="number" min="0" value={prices.video} onChange={e=>{setPrices({...prices,video:e.target.value});markDirty()}}/></label></section>
   :<div className="availGrid"><section className="card">
     <div className="row between"><h3>Weekly hours</h3><button className="link" onClick={()=>setUnavailModal(true)}>Unavailable days ›</button></div>
     {hours.map((d,di)=><div key={d.day} className="dayRow">
       <label className="dayCheck"><input type="checkbox" checked={d.on} onChange={e=>{setHours(h=>h.map((x,i)=>i===di?{...x,on:e.target.checked,slots:e.target.checked&&x.slots.length===0?[{from:'9:00 AM',to:'12:00 PM'},{from:'2:00 PM',to:'5:00 PM'}]:x.slots}:x));markDirty()}}/> {d.day}</label>
       {!d.on?<span className="muted">Unavailable</span>:<div className="slots">
         {d.slots.map((s,si)=><span key={si} className="slotPill">{slotLabel(s)}
           <button className="iconBtn tiny" aria-label={`Remove ${slotLabel(s)} on ${d.day}`} onClick={()=>{setHours(h=>h.map((x,i)=>i===di?{...x,slots:x.slots.filter((_,j)=>j!==si)}:x));markDirty()}}>✕</button></span>)}
         <span className="relative"><button className="link" onClick={()=>setAddFor(addFor===di?null:di)}>+ Add hours</button>
         {addFor===di&&<div className="popover"><b>Add hours · {d.day}</b>
           <p className="caption">{addStart}–9:00 PM</p>
           <div className="timeList">{['6:00 PM','6:30 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM'].map(t=>
             t==='6:00 PM'?<button key={t} disabled className="timeOpt disabled">{t} (In use)</button>
             :<button key={t} className={`timeOpt ${addStart===t?'sel':''}`} onClick={()=>setAddStart(t)}>{t}{addStart===t?' ✓':''}</button>)}</div>
           <p className="caption">Times already in your hours are greyed out.</p>
           <div className="row end"><button className="btn outline small" onClick={()=>setAddFor(null)}>Cancel</button>
           <button className="btn dark small" onClick={()=>{setHours(h=>h.map((x,i)=>i===di?{...x,slots:[...x.slots,{from:addStart,to:'9:00 PM'}]}:x));setAddFor(null);markDirty()}}>Add hours</button></div></div>}</span>
       </div>}
       <span className="relative"><button className="iconBtn" aria-label={`Copy ${d.day}'s hours`} onClick={()=>{setCopyFrom(copyFrom===di?null:di);setCopyTo([1,2,3,4].filter(i=>i!==di))}}>⧉</button>
       {copyFrom===di&&<div className="popover"><b>Copy {d.day}'s hours to</b>
         {DAYS.map((day,i)=>i!==di&&<label key={day} className="checkLine"><input type="checkbox" checked={copyTo.includes(i)} onChange={e=>setCopyTo(e.target.checked?[...copyTo,i]:copyTo.filter(x=>x!==i))}/> {day.slice(0,3)}{i>=5&&<small className="muted"> · Turns it on</small>}</label>)}
         <p className="caption">Replaces the hours on the days you pick.</p>
         <div className="row end"><button className="btn outline small" onClick={()=>setCopyFrom(null)}>Cancel</button>
         <button className="btn dark small" disabled={!copyTo.length} onClick={()=>{setHours(h=>h.map((x,i)=>copyTo.includes(i)?{...x,on:true,slots:JSON.parse(JSON.stringify(hours[di].slots))}:x));setCopyFrom(null);markDirty();toast(`✓ Copied to ${copyTo.length} days`)}}>Copy to {copyTo.length} days</button></div></div>}</span>
     </div>)}
   </section>
   <div className="sideCards">
     <section className="card"><h3>How fans book you</h3>
       <p className="muted">Fans pick a time inside your weekly hours, pay upfront, and you approve every request before it's confirmed.</p></section>
     <section className="card"><h3>Barter / collab calls</h3>
       <p className="muted">Let brands request a collab call instead of paying upfront.</p>
       <Toggle label={barter?'Barter / collab calls on':'Barter / collab calls off'} value={barter} onChange={v=>{setBarter(v);markDirty()}}/></section>
     {unavail.length>0&&<section className="card"><h3>Unavailable days</h3>
       {unavail.map((u,i)=><div key={i} className="unavailRow"><b>{u}</b>
       <button className="iconBtn" aria-label="Remove unavailable days" onClick={()=>{setUnavail(unavail.filter((_,j)=>j!==i));markDirty()}}>✕</button></div>)}</section>}
   </div></div>}
   {unavailModal&&<div className="overlay" role="dialog" aria-modal="true" aria-label="Add unavailable days"><div className="modal wide">
     <button className="iconBtn close" onClick={()=>setUnavailModal(false)} aria-label="Close">✕</button>
     <h2>Add unavailable days</h2><p className="muted center">October 2026</p>
     <div className="calHead">{['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=><span key={d}>{d}</span>)}</div>
     <div className="cal">{Array.from({length:4},(_,i)=><span key={'b'+i}/>)}
       {Array.from({length:31},(_,i)=>i+1).map(day=>
         <button key={day} className={`calDay ${selDays.includes(day)?'selBlack':''}`} aria-pressed={selDays.includes(day)} aria-label={`October ${day}`}
         onClick={()=>setSelDays(selDays.includes(day)?selDays.filter(x=>x!==day):[...selDays,day].sort((a,b)=>a-b))}>{day}</button>)}</div>
     <div className="warn" role="alert">⚠ Booked calls on these days stay booked — fans are not auto-refunded.</div>
     <div className="row end"><button className="btn outline" onClick={()=>setUnavailModal(false)}>Cancel</button>
     <button className="btn dark" disabled={!selDays.length} onClick={()=>{setUnavail([...unavail,`OCT ${selDays[0]} – ${selDays[selDays.length-1]}`]);setUnavailModal(false);markDirty();toast('✓ Unavailable days added — remember to save')}}>Save unavailable days</button></div>
   </div></div>}
   </>);
 }

 /* ---------- Bookings dashboard ---------- */
 if(screen==='calls')return shell(<>
   <div className="pageHead"><div><h1>Bookings</h1>
   <p className="muted">Fans pay upfront. You approve every request before it's confirmed.</p></div>
   <div className="row"><button className="btn outline" onClick={()=>navigate('availability')}>Availability</button>
   <button className="btn dark" onClick={copyLink}>Share booking page</button></div></div>

   <div className="statsGrid">
     <section className="card statCard"><small>Earned this month</small><b>₹18,400</b><p className="success">↑ 32% vs last month</p></section>
     <section className="card statCard"><small>Calls completed</small><b>24</b><p className="muted">3 this week</p></section>
     <section className="card statCard"><small>Response rate</small><b>92%</b><p className="muted">Usually within 2h</p></section>
     <section className="card statCard"><small>Profile views</small><b>1,284</b><p className="muted">creators.link/aisha</p></section>
   </div>

   <div className="dashGrid"><div>
     <div className="row between"><h3>NEEDS YOUR RESPONSE <span className="countPill">{requests.length}</span></h3>
       <button className="link" onClick={()=>toast('Past calls (demo)')}>Past calls ›</button></div>
     <p className="caption">Unanswered requests expire after 48h, or 2h before the call</p>
     <div className="callList">
     {requests.length===0&&<p className="muted card">No requests waiting. New requests will appear here.</p>}
     {requests.map(r=><article key={r.id} className="card callCard">
       <Avatar name={r.name} size={52} color={r.color}/>
       <div className="callInfo"><b>{r.name}</b> <span className="muted">{r.handle}</span>
         <p>{r.type} · {r.duration} · <b>{r.price}</b></p>
         <p className="muted">{r.meta} · <span className="amber">◷ {r.respond}</span></p>
         <p className="muted">{r.when}</p></div>
       <div className="row"><button className="link" onClick={()=>setDetail(r)}>View details ›</button>
       <button className="btn outline small" onClick={()=>setDecline(r)}>Decline</button>
       <button className="btn dark small" onClick={()=>acceptReq(r)}>Accept</button></div>
     </article>)}
     </div>

     <h3 className="sectionHead">Upcoming <span className="countPill">3</span></h3>
     <div className="callList">
     {UPCOMING.map(c=><article key={c.id} className="card callCard">
       <div className="dateBox"><small>{c.day}</small><b>{c.date}</b></div>
       <Avatar name={c.name} size={44} color={c.color}/>
       <div className="callInfo"><b>{c.name}</b>
         <p className="muted">{c.time} · {c.type} · {c.duration} · {c.price}</p>
         {c.starts&&<p className="success">◷ {c.starts}</p>}</div>
       {c.join?<><button className="btn dark small" onClick={()=>toast('Joining call with Kabir… (demo)')}>Join</button>
         <span className="relative"><button className="iconBtn" aria-label="More actions for Kabir Singh" onClick={()=>setMoreMenu(moreMenu===c.id?null:c.id)}>···</button>
         {moreMenu===c.id&&<div className="popover menu">
           <button onClick={()=>{setMoreMenu(null);toast('Reschedule link sent to Kabir')}}>Reschedule</button>
           <button onClick={()=>{setMoreMenu(null);toast('Call cancelled — Kabir refunded')}}>Cancel this call</button>
         </div>}</span></>
       :<button className="btn outline small" onClick={()=>toast(`Details for ${c.name} (demo)`)}>Details</button>}
     </article>)}
     </div>
   </div>

   <aside className="rightRail">
     <section className="card blackCard">
       {nextVariant==='8min'&&<><p className="eyebrow light">Next call in 8 min</p><h3>Kabir Singh</h3>
         <p>Today · 4:00 PM · Video · 30 min</p>
         <button className="btn whiteBtn full" onClick={()=>toast('Joining call with Kabir… (demo)')}>Join call</button>
         <p className="caption light">Check your camera and mic in the lobby before Kabir joins.</p></>}
       {nextVariant==='2h'&&<><p className="eyebrow light">Next call in 2h 15m</p><h3>Kabir Singh</h3>
         <p>Today · 4:00 PM · Video · 30 min</p>
         <button className="btn whiteBtn full" disabled>Opens at 3:50 PM</button>
         <p className="caption light">You can join 10 minutes before the call.</p></>}
       {nextVariant==='live'&&<><p className="eyebrow light"><span className="liveDot"/> Live now</p><h3>Kabir Singh</h3>
         <p>Started 2 min ago</p>
         <button className="btn redBtn full" onClick={()=>toast('Joining live call… (demo)')}>Join now</button>
         <p className="caption light">Kabir is waiting for you.</p></>}
       <div className="row wrap demoSwitch"><span className="caption light">Preview:</span>
         {[['8min','8 min'],['2h','2h 15m'],['live','Live']].map(([v,l])=><button key={v} className={`chipBtn ${nextVariant===v?'sel':''}`} onClick={()=>setNextVariant(v)}>{l}</button>)}</div>
     </section>
     <section className="card aiCard"><p>✦ Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
       <button className="link" onClick={()=>toast('AI agent conversations (demo)')}>View all ›</button></section>
   </aside></div>

   {(notif||liveNotif)&&<div className="notifStack">
     {notif&&<div className="notif" role="alert"><p className="eyebrow">STARTS IN 10 MIN</p>
       <b>Your call with Kabir is coming up</b><p>Kabir Singh • Video • 30 min</p>
       <div className="row"><button className="btn outline small" onClick={()=>setNotif(false)}>Remind me in 5 min</button>
       <button className="btn dark small" onClick={()=>{setNotif(false);toast('Opening lobby… (demo)')}}>Open lobby</button></div></div>}
     {liveNotif&&<div className="notif live" role="alert"><p className="eyebrow red">● LIVE NOW</p>
       <b>Kabir is waiting for you</b>
       <div className="row"><button className="btn redBtn small" onClick={()=>{setLiveNotif(false);toast('Joining live call… (demo)')}}>Join now</button>
       <button className="btn outline small" onClick={()=>setLiveNotif(false)}>Dismiss</button></div></div>}
   </div>}

   {detail&&<div className="overlay right" onClick={e=>e.target.classList.contains('overlay')&&setDetail(null)}>
     <aside className="sidePanel" role="dialog" aria-label={`${detail.name} request details`}>
       <button className="iconBtn close" onClick={()=>setDetail(null)} aria-label="Close details">✕</button>
       <Avatar name={detail.name} size={64} color={detail.color}/><h2>{detail.name}</h2>
       <p className="muted">{detail.handle} · {detail.meta}</p>
       <dl className="meta"><dt>Type</dt><dd>{detail.type} · {detail.duration}</dd><dt>When</dt><dd>{detail.when}</dd>
       <dt>Price</dt><dd>{detail.price}</dd><dt>Respond</dt><dd>{detail.respond}</dd></dl>
       <div className="msgBox">“{detail.message}”</div>
       <div className="panelFooter"><button className="btn outline" onClick={()=>setDecline(detail)}>Decline</button>
       <button className="btn dark" onClick={()=>acceptReq(detail)}>Accept</button></div>
     </aside></div>}

   {decline&&<div className="overlay" role="dialog" aria-modal="true" aria-label={`Decline ${decline.name.split(' ')[0]}'s request`}><div className="modal">
     <h2>Decline {decline.name.split(' ')[0]}'s request?</h2>
     <p className="muted center">{decline.name.split(' ')[0]} will be refunded {decline.price} in full.</p>
     <label>Reason (optional)<textarea rows={2} value={declineReason} onChange={e=>setDeclineReason(e.target.value)} placeholder="Optional reason…"/></label>
     <div className="row end"><button className="btn outline" onClick={()=>setDecline(null)}>Cancel</button>
     <button className="btn dangerBtn" onClick={doDecline}>Decline request</button></div></div></div>}
 </>);

 const titles={messages:'Messages',analytics:'Analytics',brands:'Brands & Work',automation:'DM Automation',scheduling:'Scheduling Posts',wallet:'Wallet & Earnings',learn:'Learn & Earn'};
 return shell(<><h1>{titles[screen]||'Home'}</h1>
   <section className="card narrow"><h3>{titles[screen]}</h3><p className="muted">This section is outside the PurpleMerit assignment scope (login + booking flows).</p>
   <div className="row"><button className="btn dark" onClick={()=>navigate('calls')}>View bookings</button>
   <button className="btn outline" onClick={()=>navigate('availability')}>Availability</button></div></section></>);
}
function Toggle({label,value,onChange}){return <div className="toggleRow"><span>{label}</span>
 <button role="switch" aria-checked={value} aria-label={label} className={`toggle ${value?'on':''}`} onClick={()=>onChange(!value)}><span/></button></div>}
function Toasts({toasts}){return <div className="toasts" aria-live="polite">{toasts.map(t=><div key={t.id} className="toast">{t.msg}{t.action&&<button className="toastAction" onClick={t.action.fn}>{t.action.label}</button>}</div>)}</div>}
