
// import { useEffect, useRef, useState } from "react";
// import Phaser from "phaser";

// // ============================================================
// // CONFIGURATION
// // ============================================================

// // Replace this with your official Stackenzo email.
// const CONTACT_EMAIL = "YOUR_EMAIL@DOMAIN.COM";

// // ============================================================
// // PHASER ROBOT SCENE
// // ============================================================

// class ContactRobotScene extends Phaser.Scene {
//   constructor() {
//     super("ContactRobotScene");

//     this.robot = null;
//     this.pupils = [];
//     this.antennaLight = null;
//     this.pointerX = 0;
//     this.pointerY = 0;
//     this.ring = null;
//     this.reducedMotion = false;
//   }

//   create() {
//     const width = this.scale.width;
//     const height = this.scale.height;

//     this.reducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     ).matches;

//     // --------------------------------------------------------
//     // BACKGROUND PARTICLES
//     // --------------------------------------------------------

//     this.particles = [];

//     for (let i = 0; i < 35; i++) {
//       const particle = this.add.circle(
//         Phaser.Math.Between(10, width - 10),
//         Phaser.Math.Between(10, height - 10),
//         Phaser.Math.Between(1, 3),
//         0xEB5C29,
//         Phaser.Math.FloatBetween(0.15, 0.6)
//       );

//       this.particles.push(particle);

//       if (!this.reducedMotion) {
//         this.tweens.add({
//           targets: particle,
//           alpha: Phaser.Math.FloatBetween(0.05, 0.55),
//           y: particle.y - Phaser.Math.Between(15, 45),
//           duration: Phaser.Math.Between(1800, 4000),
//           repeat: -1,
//           yoyo: true,
//           ease: "Sine.easeInOut",
//           delay: Phaser.Math.Between(0, 2000),
//         });
//       }
//     }

//     // --------------------------------------------------------
//     // ROBOT GLOW / ORBIT
//     // --------------------------------------------------------

//     this.ring = this.add.graphics();

//     this.drawRing(width, height);

//     // --------------------------------------------------------
//     // ROBOT CONTAINER
//     // --------------------------------------------------------

//     this.robot = this.add.container(
//       width / 2,
//       height / 2
//     );

//     this.robot.setDepth(5);

//     // --------------------------------------------------------
//     // ANTENNA
//     // --------------------------------------------------------

//     const antenna = this.add.graphics();

//     antenna.lineStyle(5, 0xC9CDD2, 1);
//     antenna.beginPath();
//     antenna.moveTo(0, -102);
//     antenna.lineTo(0, -132);
//     antenna.strokePath();

//     antenna.lineStyle(2, 0xEB5C29, 0.8);
//     antenna.beginPath();
//     antenna.moveTo(0, -132);
//     antenna.lineTo(0, -140);
//     antenna.strokePath();

//     this.robot.add(antenna);

//     this.antennaLight = this.add.circle(
//       0,
//       -146,
//       8,
//       0xEB5C29
//     );

//     this.antennaLight.setStrokeStyle(2, 0xFFFFFF, 0.5);

//     this.robot.add(this.antennaLight);

//     // --------------------------------------------------------
//     // ROBOT EARS
//     // --------------------------------------------------------

//     const leftEar = this.add.rectangle(
//       -96, -42, 18, 48, 0x33363D
//     );

//     leftEar.setStrokeStyle(2, 0xEB5C29, 0.8);
//     this.robot.add(leftEar);

//     const rightEar = this.add.rectangle(
//       96, -42, 18, 48, 0x33363D
//     );

//     rightEar.setStrokeStyle(2, 0xEB5C29, 0.8);
//     this.robot.add(rightEar);

//     // Ear lights
//     this.robot.add(
//       this.add.circle(-96, -42, 5, 0xEB5C29)
//     );

//     this.robot.add(
//       this.add.circle(96, -42, 5, 0xEB5C29)
//     );

//     // --------------------------------------------------------
//     // ROBOT HEAD
//     // --------------------------------------------------------

//     const head = this.add.graphics();

//     head.fillStyle(0xD9DEE4, 1);
//     head.fillRoundedRect(-88, -105, 176, 132, 26);

//     head.lineStyle(3, 0xFFFFFF, 0.85);
//     head.strokeRoundedRect(-88, -105, 176, 132, 26);

//     // Dark face display
//     head.fillStyle(0x111419, 1);
//     head.fillRoundedRect(-76, -94, 152, 110, 20);

//     // Orange face details
//     head.lineStyle(2, 0xEB5C29, 0.7);
//     head.strokeRoundedRect(-76, -94, 152, 110, 20);

//     this.robot.add(head);

//     // --------------------------------------------------------
//     // ROBOT EYES
//     // --------------------------------------------------------

//     const leftEye = this.add.ellipse(
//       -35, -47, 32, 39, 0xFFFFFF
//     );

//     const rightEye = this.add.ellipse(
//       35, -47, 32, 39, 0xFFFFFF
//     );

//     this.robot.add(leftEye);
//     this.robot.add(rightEye);

//     const leftPupil = this.add.circle(
//       -35, -47, 11, 0xEB5C29
//     );

//     const rightPupil = this.add.circle(
//       35, -47, 11, 0xEB5C29
//     );

//     this.robot.add(leftPupil);
//     this.robot.add(rightPupil);

//     this.pupils = [
//       { object: leftPupil, x: -35, y: -47 },
//       { object: rightPupil, x: 35, y: -47 },
//     ];

//     // --------------------------------------------------------
//     // ROBOT MOUTH
//     // --------------------------------------------------------

//     const mouth = this.add.graphics();

//     mouth.lineStyle(4, 0xEB5C29, 1);
//     mouth.beginPath();
//     mouth.moveTo(-16, -19);
//     mouth.lineTo(-7, -13);
//     mouth.lineTo(7, -13);
//     mouth.lineTo(16, -19);
//     mouth.strokePath();

//     this.robot.add(mouth);

//     // --------------------------------------------------------
//     // ROBOT NECK
//     // --------------------------------------------------------

//     const neck = this.add.rectangle(
//       0, 34, 42, 20, 0x555B64
//     );

//     this.robot.add(neck);

//     // --------------------------------------------------------
//     // ROBOT BODY
//     // --------------------------------------------------------

//     const body = this.add.graphics();

//     body.fillStyle(0xC7CDD4, 1);
//     body.fillRoundedRect(-69, 42, 138, 105, 23);

//     body.lineStyle(3, 0xFFFFFF, 0.6);
//     body.strokeRoundedRect(-69, 42, 138, 105, 23);

//     body.fillStyle(0x15191F, 1);
//     body.fillRoundedRect(-53, 54, 106, 78, 17);

//     body.lineStyle(2, 0xEB5C29, 0.8);
//     body.strokeRoundedRect(-53, 54, 106, 78, 17);

//     this.robot.add(body);

//     // Robot chest core
//     const core = this.add.circle(
//       0, 91, 18, 0xEB5C29, 0.9
//     );

//     core.setStrokeStyle(4, 0xFFFFFF, 0.45);

//     this.robot.add(core);

//     const coreInner = this.add.circle(
//       0, 91, 8, 0xFFFFFF, 0.9
//     );

//     this.robot.add(coreInner);

//     // --------------------------------------------------------
//     // ROBOT ARMS
//     // --------------------------------------------------------

//     const leftArm = this.add.rectangle(
//       -83, 84, 23, 73, 0xAEB5BE
//     );

//     leftArm.setStrokeStyle(2, 0xFFFFFF, 0.5);
//     leftArm.setRotation(-0.18);

//     this.robot.add(leftArm);

//     const rightArm = this.add.rectangle(
//       83, 84, 23, 73, 0xAEB5BE
//     );

//     rightArm.setStrokeStyle(2, 0xFFFFFF, 0.5);
//     rightArm.setRotation(0.18);

//     this.robot.add(rightArm);

//     this.robot.add(
//       this.add.circle(-87, 124, 13, 0xEB5C29)
//     );

//     this.robot.add(
//       this.add.circle(87, 124, 13, 0xEB5C29)
//     );

//     // --------------------------------------------------------
//     // ROBOT LEGS
//     // --------------------------------------------------------

//     const leftLeg = this.add.rectangle(
//       -34, 157, 26, 35, 0x9DA5AF
//     );

//     const rightLeg = this.add.rectangle(
//       34, 157, 26, 35, 0x9DA5AF
//     );

//     this.robot.add(leftLeg);
//     this.robot.add(rightLeg);

//     const leftFoot = this.add.rectangle(
//       -36, 177, 48, 16, 0xEB5C29
//     );

//     const rightFoot = this.add.rectangle(
//       36, 177, 48, 16, 0xEB5C29
//     );

//     this.robot.add(leftFoot);
//     this.robot.add(rightFoot);

//     // --------------------------------------------------------
//     // ROBOT SHADOW
//     // --------------------------------------------------------

//     this.shadow = this.add.ellipse(
//       width / 2,
//       height / 2 + 200,
//       175,
//       25,
//       0x000000,
//       0.35
//     );

//     // --------------------------------------------------------
//     // FLOATING ANIMATION
//     // --------------------------------------------------------

//     if (!this.reducedMotion) {
//       this.tweens.add({
//         targets: this.robot,
//         y: height / 2 - 12,
//         duration: 2200,
//         yoyo: true,
//         repeat: -1,
//         ease: "Sine.easeInOut",
//       });

//       this.tweens.add({
//         targets: this.robot,
//         angle: 2,
//         duration: 3500,
//         yoyo: true,
//         repeat: -1,
//         ease: "Sine.easeInOut",
//       });

//       this.tweens.add({
//         targets: this.antennaLight,
//         alpha: 0.25,
//         scale: 1.5,
//         duration: 800,
//         yoyo: true,
//         repeat: -1,
//         ease: "Sine.easeInOut",
//       });

//       this.tweens.add({
//         targets: this.shadow,
//         scaleX: 0.8,
//         alpha: 0.18,
//         duration: 2200,
//         yoyo: true,
//         repeat: -1,
//         ease: "Sine.easeInOut",
//       });
//     }

//     // --------------------------------------------------------
//     // BLINK ANIMATION
//     // --------------------------------------------------------

//     this.time.addEvent({
//       delay: 3500,
//       loop: true,
//       callback: () => {
//         if (!this.scene.isActive()) return;

//         this.tweens.add({
//           targets: [leftEye, rightEye],
//           scaleY: 0.08,
//           duration: 100,
//           yoyo: true,
//           ease: "Sine.easeInOut",
//         });
//       },
//     });

//     // --------------------------------------------------------
//     // RESPONSIVE POSITIONING
//     // --------------------------------------------------------

//     this.scale.on(
//       Phaser.Scale.Events.RESIZE,
//       this.handleResize,
//       this
//     );
//   }

//   drawRing(width, height) {
//     this.ring.clear();

//     this.ring.lineStyle(1, 0xEB5C29, 0.2);
//     this.ring.strokeCircle(
//       width / 2,
//       height / 2,
//       Math.min(width * 0.34, height * 0.35)
//     );

//     this.ring.lineStyle(1, 0xFFFFFF, 0.08);
//     this.ring.strokeCircle(
//       width / 2,
//       height / 2,
//       Math.min(width * 0.42, height * 0.44)
//     );
//   }

//   handleResize(gameSize) {
//     const width = gameSize.width;
//     const height = gameSize.height;

//     if (this.robot) {
//       this.robot.setPosition(width / 2, height / 2);
//     }

//     if (this.shadow) {
//       this.shadow.setPosition(width / 2, height / 2 + 200);
//     }

//     this.drawRing(width, height);
//   }

//   setPointer(x, y) {
//     this.pointerX = Phaser.Math.Clamp(x, -1, 1);
//     this.pointerY = Phaser.Math.Clamp(y, -1, 1);
//   }

//   update() {
//     if (!this.pupils) return;

//     this.pupils.forEach((pupil) => {
//       pupil.object.setPosition(
//         pupil.x + this.pointerX * 6,
//         pupil.y + this.pointerY * 5
//       );
//     });
//   }
// }

// // ============================================================
// // CONTACT SECTION COMPONENT
// // ============================================================

// export default function ContactSection() {
//   const gameHostRef = useRef(null);
//   const gameRef = useRef(null);
//   const sectionRef = useRef(null);

//   const [form, setForm] = useState({
//     name: "",
//     company: "",
//     email: "",
//     phone: "",
//     service: "",
//     message: "",
//   });

//   const [submitted, setSubmitted] = useState(false);

//   // ----------------------------------------------------------
//   // INITIALIZE PHASER
//   // ----------------------------------------------------------

//   useEffect(() => {
//     if (!gameHostRef.current || gameRef.current) return;

//     const game = new Phaser.Game({
//       type: Phaser.AUTO,
//       parent: gameHostRef.current,
//       transparent: true,
//       backgroundColor: "rgba(0,0,0,0)",
//       antialias: true,

//       scale: {
//         mode: Phaser.Scale.RESIZE,
//         width: "100%",
//         height: "100%",
//       },

//       scene: ContactRobotScene,

//       render: {
//         transparent: true,
//         antialias: true,
//         pixelArt: false,
//       },

//       audio: {
//         noAudio: true,
//       },
//     });

//     gameRef.current = game;

//     return () => {
//       game.destroy(true);
//       gameRef.current = null;
//     };
//   }, []);

//   // ----------------------------------------------------------
//   // ROBOT TRACKS MOUSE
//   // ----------------------------------------------------------

//   const handlePointerMove = (event) => {
//     const rect = event.currentTarget.getBoundingClientRect();

//     const x =
//       ((event.clientX - rect.left) / rect.width - 0.5) * 2;

//     const y =
//       ((event.clientY - rect.top) / rect.height - 0.5) * 2;

//     const scene = gameRef.current?.scene.getScene(
//       "ContactRobotScene"
//     );

//     if (scene?.scene.isActive()) {
//       scene.setPointer(x, y);
//     }
//   };

//   const handlePointerLeave = () => {
//     const scene = gameRef.current?.scene.getScene(
//       "ContactRobotScene"
//     );

//     if (scene?.scene.isActive()) {
//       scene.setPointer(0, 0);
//     }
//   };

//   // ----------------------------------------------------------
//   // FORM HANDLING
//   // ----------------------------------------------------------

//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setForm((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();

//     if (
//       !CONTACT_EMAIL ||
//       CONTACT_EMAIL === "YOUR_EMAIL@DOMAIN.COM"
//     ) {
//       alert(
//         "Please configure CONTACT_EMAIL in ContactSection.jsx first."
//       );
//       return;
//     }

//     const subject = encodeURIComponent(
//       `Website Enquiry - ${form.name}`
//     );

//     const body = encodeURIComponent(
//       `Name: ${form.name}
// Company: ${form.company}
// Email: ${form.email}
// Phone: ${form.phone}
// Interested in: ${form.service}

// Project details:
// ${form.message}`
//     );

//     const mailtoLink =
//       `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

//     window.location.href = mailtoLink;

//     setSubmitted(true);
//   };

//   // ----------------------------------------------------------
//   // INPUT STYLES
//   // ----------------------------------------------------------

//   const inputClass =
//     "w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-white/25 hover:border-white/20 focus:border-[#EB5C29]/70 focus:bg-white/[0.06] focus:ring-1 focus:ring-[#EB5C29]/20";

//   const labelClass =
//     "mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50";

//   return (
//     <section
//       ref={sectionRef}
//       id="contact"
//       className="relative isolate overflow-hidden bg-[#0B0B0D] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
//     >
//       {/* -------------------------------------------------- */}
//       {/* BACKGROUND EFFECTS */}
//       {/* -------------------------------------------------- */}

//       <div className="pointer-events-none absolute -left-64 top-1/4 h-[500px] w-[500px] rounded-full bg-[#EB5C29]/[0.07] blur-[150px]" />

//       <div className="pointer-events-none absolute -right-64 bottom-0 h-[500px] w-[500px] rounded-full bg-[#EB5C29]/[0.05] blur-[150px]" />

//       <div
//         className="pointer-events-none absolute inset-0 opacity-[0.035]"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
//           backgroundSize: "65px 65px",
//         }}
//       />

//       <div className="relative z-10 mx-auto max-w-7xl">

//         {/* ------------------------------------------------ */}
//         {/* SECTION HEADING */}
//         {/* ------------------------------------------------ */}

//         <div className="mb-16 max-w-3xl">
//           <div className="mb-6 flex items-center gap-3">
//             <span className="h-px w-10 bg-[#EB5C29]" />

//             <span className="text-xs font-bold tracking-[0.35em] text-[#EB5C29]">
//               LET'S CONNECT
//             </span>
//           </div>

//           <h2 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
//             Have an idea?
//             <span className="mt-2 block text-white/35">
//               Let's build it together.
//             </span>
//           </h2>

//           <p className="mt-7 max-w-xl text-sm leading-8 text-white/50 sm:text-base">
//             Great technology begins with a conversation.
//             Tell us what you're imagining, and let's explore
//             how we can turn it into something real.
//           </p>
//         </div>

//         {/* ------------------------------------------------ */}
//         {/* MAIN CONTACT LAYOUT */}
//         {/* ------------------------------------------------ */}

//         <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">

//           {/* ============================================== */}
//           {/* LEFT - ROBOT ASSISTANT */}
//           {/* ============================================== */}

//           <div
//             onPointerMove={handlePointerMove}
//             onPointerLeave={handlePointerLeave}
//             className="relative flex min-h-[440px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111114]/80 sm:min-h-[540px]"
//           >
//             {/* Robot canvas */}
//             <div
//               ref={gameHostRef}
//               className="absolute inset-0"
//               style={{
//                 pointerEvents: "none",
//               }}
//             />

//             {/* Robot information */}
//             <div className="pointer-events-none absolute left-6 top-6 z-10">
//               <span className="text-[9px] font-bold tracking-[0.25em] text-[#EB5C29]">
//                 STACKENZO AI
//               </span>

//               <h3 className="mt-2 text-xl font-semibold text-white">
//                 Your ideas, our mission.
//               </h3>
//             </div>

//             {/* Bottom status */}
//             <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between border-t border-white/10 pt-5">
//               <div>
//                 <div className="flex items-center gap-2">
//                   <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

//                   <span className="text-[10px] font-semibold tracking-[0.16em] text-white/70">
//                     READY TO CONNECT
//                   </span>
//                 </div>

//                 <p className="mt-2 text-xs text-white/35">
//                   Let's create something meaningful.
//                 </p>
//               </div>

//               <div className="text-right">
//                 <span className="block text-[9px] tracking-[0.2em] text-white/30">
//                   SYSTEM
//                 </span>

//                 <span className="text-xs font-semibold text-[#EB5C29]">
//                   ONLINE
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* ============================================== */}
//           {/* RIGHT - CONTACT FORM */}
//           {/* ============================================== */}

//           <div className="rounded-3xl border border-white/10 bg-[#111114]/80 p-6 backdrop-blur-xl sm:p-9 lg:p-10">

//             <div className="mb-8">
//               <span className="text-[9px] font-bold tracking-[0.25em] text-[#EB5C29]">
//                 START A CONVERSATION
//               </span>

//               <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
//                 Tell us about your project.
//               </h3>

//               <p className="mt-3 text-sm leading-7 text-white/45">
//                 Share a few details and let's find the right
//                 solution for your requirements.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-5">

//               {/* Name and company */}
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <div>
//                   <label className={labelClass}>
//                     Full Name *
//                   </label>

//                   <input
//                     required
//                     name="name"
//                     value={form.name}
//                     onChange={handleChange}
//                     placeholder="Your name"
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label className={labelClass}>
//                     Company
//                   </label>

//                   <input
//                     name="company"
//                     value={form.company}
//                     onChange={handleChange}
//                     placeholder="Company name"
//                     className={inputClass}
//                   />
//                 </div>
//               </div>

//               {/* Email and phone */}
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <div>
//                   <label className={labelClass}>
//                     Email Address *
//                   </label>

//                   <input
//                     required
//                     type="email"
//                     name="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     placeholder="you@company.com"
//                     className={inputClass}
//                   />
//                 </div>

//                 <div>
//                   <label className={labelClass}>
//                     Phone Number
//                   </label>

//                   <input
//                     type="tel"
//                     name="phone"
//                     value={form.phone}
//                     onChange={handleChange}
//                     placeholder="+91 XXXXX XXXXX"
//                     className={inputClass}
//                   />
//                 </div>
//               </div>

//               {/* Service selection */}
//               <div>
//                 <label className={labelClass}>
//                   What are you looking for? *
//                 </label>

//                 <select
//                   required
//                   name="service"
//                   value={form.service}
//                   onChange={handleChange}
//                   className={`${inputClass} appearance-none`}
//                 >
//                   <option value="" disabled className="bg-[#111114]">
//                     Select a service
//                   </option>

//                   <option value="Enterprise Software Development" className="bg-[#111114]">
//                     Enterprise Software Development
//                   </option>

//                   <option value="AI & Computer Vision" className="bg-[#111114]">
//                     AI & Computer Vision
//                   </option>

//                   <option value="Web & Mobile Applications" className="bg-[#111114]">
//                     Web & Mobile Applications
//                   </option>

//                   <option value="IoT & Research and Development" className="bg-[#111114]">
//                     IoT & Research and Development
//                   </option>

//                   <option value="IT Services" className="bg-[#111114]">
//                     IT Services
//                   </option>

//                   <option value="Other" className="bg-[#111114]">
//                     Other
//                   </option>
//                 </select>
//               </div>

//               {/* Message */}
//               <div>
//                 <label className={labelClass}>
//                   Tell us about your project *
//                 </label>

//                 <textarea
//                   required
//                   name="message"
//                   value={form.message}
//                   onChange={handleChange}
//                   rows={5}
//                   placeholder="Tell us about your idea, requirements or challenge..."
//                   className={`${inputClass} resize-none`}
//                 />
//               </div>

//               {/* Submit */}
//               <button
//                 type="submit"
//                 className="group relative flex w-full items-center justify-center gap-4 overflow-hidden rounded-xl bg-[#EB5C29] px-6 py-5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F36B38] hover:shadow-[0_12px_35px_rgba(235,92,41,0.25)]"
//               >
//                 <span className="relative z-10">
//                   {submitted ? "OPEN EMAIL AGAIN" : "SEND YOUR MESSAGE"}
//                 </span>

//                 <span className="relative z-10 text-xl transition-transform duration-300 group-hover:translate-x-2">
//                   →
//                 </span>

//                 <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover:translate-x-0" />
//               </button>

//               <p className="text-center text-[10px] leading-5 text-white/30">
//                 Your project details will be prepared in your
//                 default email application.
//               </p>
//             </form>
//           </div>
//         </div>

//         {/* ------------------------------------------------ */}
//         {/* BOTTOM CONTACT DETAILS */}
//         {/* ------------------------------------------------ */}

//         <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">

//           <div>
//             <span className="text-[9px] font-bold tracking-[0.22em] text-white/35">
//               EMAIL
//             </span>

//             <p className="mt-3 text-sm font-medium text-white">
//               Let's discuss your next project.
//             </p>
//           </div>

//           <div>
//             <span className="text-[9px] font-bold tracking-[0.22em] text-white/35">
//               LOCATION
//             </span>

//             <p className="mt-3 text-sm font-medium text-white">
//               Nellore, Andhra Pradesh, India
//             </p>
//           </div>

//           <div>
//             <span className="text-[9px] font-bold tracking-[0.22em] text-white/35">
//               FOLLOW OUR JOURNEY
//             </span>

//             <p className="mt-3 text-sm font-medium text-white">
//               Building technology for tomorrow.
//             </p>
//           </div>
//         </div>

//         {/* ------------------------------------------------ */}
//         {/* FOOTER */}
//         {/* ------------------------------------------------ */}

//         <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
//           <div>
//             <span className="text-xl font-bold tracking-tight text-white">
//               STACKENZO
//               <span className="text-[#EB5C29]">.</span>
//             </span>

//             <p className="mt-2 text-[10px] tracking-wider text-white/35">
//               ENGINEERING IDEAS INTO REALITY.
//             </p>
//           </div>

//           <p className="text-xs text-white/35">
//             © {new Date().getFullYear()} Stackenzo Private Limited.
//             All rights reserved.
//           </p>

//           <a
//             href="#top"
//             className="text-xs font-semibold text-white/60 transition-colors hover:text-[#EB5C29]"
//           >
//             BACK TO TOP ↑
//           </a>
//         </div>

//       </div>
//     </section>
//   );
// }



import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import ContactRobot from "./ContactRobot";
import { ArrowRight } from 'lucide-react'

// ============================================================
// CONFIGURATION
// ============================================================

// Replace this with your official Stackenzo email.
const CONTACT_EMAIL = "YOUR_EMAIL@DOMAIN.COM";

const reveal = (delay = 0, x = 0, y = 40) => ({
  initial: { opacity: 0, x, y },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

// ============================================================
// CONTACT SECTION COMPONENT
// ============================================================

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // ----------------------------------------------------------
  // FORM HANDLING
  // ----------------------------------------------------------

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !CONTACT_EMAIL ||
      CONTACT_EMAIL === "YOUR_EMAIL@DOMAIN.COM"
    ) {
      alert(
        "Please configure CONTACT_EMAIL in ContactSection.jsx first."
      );
      return;
    }

    const subject = encodeURIComponent(
      `Website Enquiry - ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}
Company: ${form.company}
Email: ${form.email}
Phone: ${form.phone}
Interested in: ${form.service}

Project details:
${form.message}`
    );

    const mailtoLink =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;

    setSubmitted(true);
  };

  // ----------------------------------------------------------
  // INPUT STYLES
  // ----------------------------------------------------------

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3.5 text-base text-white outline-none sm:text-sm transition-all duration-300 placeholder:text-white/25 hover:border-white/20 focus:border-[#EB5C29]/70 focus:bg-white/[0.06] focus:ring-1 focus:ring-[#EB5C29]/20";

  const labelClass =
    "mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50";

  return (
    // <MotionConfig reducedMotion="user">
    //   <section
    //     id="contact"
    //     className="relative isolate overflow-hidden bg-[#0B0B0D] px-4 py-16 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    //   >
    //     {/* -------------------------------------------------- */}
    //     {/* BACKGROUND EFFECTS */}
    //     {/* -------------------------------------------------- */}

    //     <div className="pointer-events-none absolute -left-64 top-1/4 h-[500px] w-[500px] rounded-full bg-[#EB5C29]/[0.07] blur-[150px]" />

    //     <div className="pointer-events-none absolute -right-64 bottom-0 h-[500px] w-[500px] rounded-full bg-[#EB5C29]/[0.05] blur-[150px]" />

    //     <div
    //       className="pointer-events-none absolute inset-0 opacity-[0.035]"
    //       style={{
    //         backgroundImage:
    //           "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
    //         backgroundSize: "65px 65px",
    //       }}
    //     />

    //     <div className="relative z-10 mx-auto max-w-7xl">

    //       {/* ------------------------------------------------ */}
    //       {/* SECTION HEADING */}
    //       {/* ------------------------------------------------ */}

    //       <motion.div {...reveal()} className="mb-10 max-w-3xl sm:mb-16">
    //         <div className="mb-6 flex items-center gap-3">
    //           <span className="h-px w-10 bg-[#EB5C29]" />

    //           <span className="text-xs font-bold tracking-[0.35em] text-[#EB5C29]">
    //             LET'S CONNECT
    //           </span>
    //         </div>

    //         <h2 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
    //           Have an idea?
    //           <span className="mt-2 block text-white/40">
    //             Let's build it together.
    //           </span>
    //         </h2>

    //         <p className="mt-7 max-w-xl text-sm leading-8 text-white/50 sm:text-base">
    //           Great technology begins with a conversation.
    //           Tell us what you're imagining, and let's explore
    //           how we can turn it into something real.
    //         </p>
    //       </motion.div>

    //       {/* ------------------------------------------------ */}
    //       {/* MAIN CONTACT LAYOUT */}
    //       {/* ------------------------------------------------ */}

    //       <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">

    //         {/* ============================================== */}
    //         {/* LEFT - ROBOT ASSISTANT */}
    //         {/* ============================================== */}

    //         <motion.div
    //           {...reveal(0.1, -50, 0)}
    //           className="relative flex min-h-[460px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_50%_45%,#2a150d_0%,#141012_45%,#0F0F12_80%)] sm:min-h-[600px]"
    //         >
    //           {/* 3D robot */}
    //           <ContactRobot />

    //           {/* Robot information */}
    //           <div className="pointer-events-none absolute left-6 top-6 z-10">
    //             <span className="text-[9px] font-bold tracking-[0.25em] text-[#EB5C29]">
    //               STACKENZO AI
    //             </span>

    //             <h3 className="mt-2 text-xl font-semibold text-white">
    //               Your ideas, our mission.
    //             </h3>
    //           </div>

    //           {/* Bottom status */}
    //           <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between border-t border-white/10 pt-5">
    //             <div>
    //               <div className="flex items-center gap-2">
    //                 <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

    //                 <span className="text-[10px] font-semibold tracking-[0.16em] text-white/70">
    //                   READY TO CONNECT
    //                 </span>
    //               </div>

    //               <p className="mt-2 text-xs text-white/50">
    //                 Let's create something meaningful.
    //               </p>
    //             </div>

    //             <div className="text-right">
    //               <span className="block text-[9px] tracking-[0.2em] text-white/45">
    //                 SYSTEM
    //               </span>

    //               <span className="text-xs font-semibold text-[#EB5C29]">
    //                 ONLINE
    //               </span>
    //             </div>
    //           </div>
    //         </motion.div>

    //         {/* ============================================== */}
    //         {/* RIGHT - CONTACT FORM */}
    //         {/* ============================================== */}

    //         <motion.div {...reveal(0.2, 50, 0)} className="rounded-3xl border border-white/10 bg-[#111114]/80 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-9 lg:p-10">

    //           <div className="mb-8">
    //             <span className="text-[9px] font-bold tracking-[0.25em] text-[#EB5C29]">
    //               START A CONVERSATION
    //             </span>

    //             <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
    //               Tell us about your project.
    //             </h3>

    //             <p className="mt-3 text-sm leading-7 text-white/45">
    //               Share a few details and let's find the right
    //               solution for your requirements.
    //             </p>
    //           </div>

    //           <form onSubmit={handleSubmit} className="space-y-5">

    //             {/* Name and company */}
    //             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
    //               <div>
    //                 <label htmlFor="contact-name" className={labelClass}>
    //                   Full Name *
    //                 </label>

    //                 <input
    //                   required
    //                   id="contact-name"
    //                   name="name"
    //                   value={form.name}
    //                   onChange={handleChange}
    //                   placeholder="Your name"
    //                   className={inputClass}
    //                 />
    //               </div>

    //               <div>
    //                 <label htmlFor="contact-company" className={labelClass}>
    //                   Company
    //                 </label>

    //                 <input
    //                   id="contact-company"
    //                   name="company"
    //                   value={form.company}
    //                   onChange={handleChange}
    //                   placeholder="Company name"
    //                   className={inputClass}
    //                 />
    //               </div>
    //             </div>

    //             {/* Email and phone */}
    //             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
    //               <div>
    //                 <label htmlFor="contact-email" className={labelClass}>
    //                   Email Address *
    //                 </label>

    //                 <input
    //                   required
    //                   type="email"
    //                   id="contact-email"
    //                   name="email"
    //                   value={form.email}
    //                   onChange={handleChange}
    //                   placeholder="you@company.com"
    //                   className={inputClass}
    //                 />
    //               </div>

    //               <div>
    //                 <label htmlFor="contact-phone" className={labelClass}>
    //                   Phone Number
    //                 </label>

    //                 <input
    //                   type="tel"
    //                   id="contact-phone"
    //                   name="phone"
    //                   value={form.phone}
    //                   onChange={handleChange}
    //                   placeholder="+91 XXXXX XXXXX"
    //                   className={inputClass}
    //                 />
    //               </div>
    //             </div>

    //             {/* Service selection */}
    //             <div>
    //               <label htmlFor="contact-service" className={labelClass}>
    //                 What are you looking for? *
    //               </label>

    //               <select
    //                 required
    //                 id="contact-service"
    //                 name="service"
    //                 value={form.service}
    //                 onChange={handleChange}
    //                 className={`${inputClass} appearance-none`}
    //               >
    //                 <option value="" disabled className="bg-[#111114]">
    //                   Select a service
    //                 </option>

    //                 <option value="Enterprise Software Development" className="bg-[#111114]">
    //                   Enterprise Software Development
    //                 </option>

    //                 <option value="AI & Computer Vision" className="bg-[#111114]">
    //                   AI & Computer Vision
    //                 </option>

    //                 <option value="Web & Mobile Applications" className="bg-[#111114]">
    //                   Web & Mobile Applications
    //                 </option>

    //                 <option value="IoT & Research and Development" className="bg-[#111114]">
    //                   IoT & Research and Development
    //                 </option>

    //                 <option value="IT Services" className="bg-[#111114]">
    //                   IT Services
    //                 </option>

    //                 <option value="Other" className="bg-[#111114]">
    //                   Other
    //                 </option>
    //               </select>
    //             </div>

    //             {/* Message */}
    //             <div>
    //               <label htmlFor="contact-message" className={labelClass}>
    //                 Tell us about your project *
    //               </label>

    //               <textarea
    //                 required
    //                 id="contact-message"
    //                 name="message"
    //                 value={form.message}
    //                 onChange={handleChange}
    //                 rows={5}
    //                 placeholder="Tell us about your idea, requirements or challenge..."
    //                 className={`${inputClass} resize-none`}
    //               />
    //             </div>

    //             {/* Submit */}
    //             <button
    //               type="submit"
    //               className="group cursor-pointer relative flex w-full items-center justify-center gap-4 overflow-hidden rounded-xl bg-[#EB5C29] px-6 py-5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F36B38] hover:shadow-[0_12px_35px_rgba(235,92,41,0.25)]"
    //             >
    //               <span className="relative z-10">
    //                 {submitted ? "OPEN EMAIL AGAIN" : "SEND YOUR MESSAGE"}
    //               </span>

    //               <span className="relative z-10 text-xl transition-transform duration-300 group-hover:translate-x-2">
    //                 <ArrowRight />
    //               </span>

    //               <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover:translate-x-0" />
    //             </button>

    //             <p className="text-center text-[10px] leading-5 text-white/45">
    //               Your project details will be prepared in your
    //               default email application.
    //             </p>
    //           </form>
    //         </motion.div>
    //       </div>

    //       {/* ------------------------------------------------ */}
    //       {/* BOTTOM CONTACT DETAILS */}
    //       {/* ------------------------------------------------ */}

    //       {/* <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">

    //         <div>
    //           <span className="text-[9px] font-bold tracking-[0.22em] text-white/50">
    //             EMAIL
    //           </span>

    //           <p className="mt-3 text-sm font-medium text-white">
    //             Let's discuss your next project.
    //           </p>
    //         </div>

    //         <div>
    //           <span className="text-[9px] font-bold tracking-[0.22em] text-white/50">
    //             LOCATION
    //           </span>

    //           <p className="mt-3 text-sm font-medium text-white">
    //             Nellore, Andhra Pradesh, India
    //           </p>
    //         </div>

    //         <div>
    //           <span className="text-[9px] font-bold tracking-[0.22em] text-white/50">
    //             FOLLOW OUR JOURNEY
    //           </span>

    //           <p className="mt-3 text-sm font-medium text-white">
    //             Building technology for tomorrow.
    //           </p>
    //         </div>
    //       </div> */}

    //       {/* ------------------------------------------------ */}
    //       {/* FOOTER */}
    //       {/* ------------------------------------------------ */}

    //       {/* <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
    //         <div>
    //           <span className="text-xl font-bold tracking-tight text-white">
    //             STACKENZO
    //             <span className="text-[#EB5C29]">.</span>
    //           </span>

    //           <p className="mt-2 text-[10px] tracking-wider text-white/50">
    //             ENGINEERING IDEAS INTO REALITY.
    //           </p>
    //         </div>

    //         <p className="text-xs text-white/50">
    //           © {new Date().getFullYear()} Stackenzo Private Limited.
    //           All rights reserved.
    //         </p>

    //         <a
    //           href="#home"
    //           className="text-xs font-semibold text-white/60 transition-colors hover:text-[#EB5C29]"
    //         >
    //           BACK TO TOP ↑
    //         </a>
    //       </div> */}

    //     </div>
    //   </section>
    // </MotionConfig>

    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        className="
      relative isolate overflow-hidden bg-[#0B0B0D] text-white

      px-3 py-10
      min-[360px]:px-4 min-[360px]:py-11
      min-[390px]:px-4 min-[390px]:py-12
      min-[430px]:px-5
      min-[480px]:px-6 min-[480px]:py-14
      min-[580px]:px-7 min-[580px]:py-16
      min-[768px]:px-8 min-[768px]:py-18
      min-[992px]:px-7 min-[992px]:py-20
      min-[1050px]:px-8
      min-[1130px]:px-9
      min-[1200px]:px-10
      min-[1280px]:px-20
      min-[1400px]:px-12 min-[1400px]:py-28
    "
      >
        {/* BACKGROUND EFFECTS */}
        <div className="
      pointer-events-none absolute -left-64 top-1/4
      h-[clamp(220px,36vw,500px)]
      w-[clamp(220px,36vw,500px)]
      rounded-full bg-[#EB5C29]/[0.07]
      blur-[clamp(70px,11vw,150px)]
    " />

        <div className="
      pointer-events-none absolute -right-64 bottom-0
      h-[clamp(220px,36vw,500px)]
      w-[clamp(220px,36vw,500px)]
      rounded-full bg-[#EB5C29]/[0.05]
      blur-[clamp(70px,11vw,150px)]
    " />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl">

          {/* SECTION HEADING */}
          <motion.div
            {...reveal()}
            className="
          mb-8 max-w-3xl
          min-[480px]:mb-10
          min-[768px]:mb-12
          min-[992px]:mb-12
          min-[1200px]:mb-14
          min-[1400px]:mb-16
        "
          >
            <div className="
          mb-4 flex items-center gap-2
          min-[480px]:mb-5 min-[480px]:gap-3
          min-[768px]:mb-6
        ">
              <span className="h-px w-7 bg-[#EB5C29] min-[480px]:w-10" />

              <span className="
            text-[9px] font-bold tracking-[0.2em] text-[#EB5C29]
            min-[390px]:text-[10px]
            min-[480px]:text-[11px]
            min-[580px]:text-xs min-[580px]:tracking-[0.3em]
            min-[768px]:tracking-[0.35em]
          ">
                LET'S CONNECT
              </span>
            </div>

            <h2 className="
          font-bold leading-[1.12] tracking-tight

          text-[clamp(1.65rem,5vw,2rem)]
          min-[360px]:text-[1.8rem]
          min-[390px]:text-[1.9rem]
          min-[430px]:text-[2rem]
          min-[480px]:text-[2.25rem]
          min-[580px]:text-[2.6rem]
          min-[768px]:text-[3rem]
          min-[992px]:text-[2.7rem]
          min-[1050px]:text-[2.65rem]
          min-[1130px]:text-[2.6rem]
          min-[1200px]:text-[2.8rem]
          min-[1280px]:text-[3.4rem]
          min-[1400px]:text-[3.5rem]
        ">
              Have an idea?

              <span className="
            mt-1 block text-white/40
            min-[480px]:mt-2
          ">
                Let's build it together.
              </span>
            </h2>

            <p className="
          mt-3 max-w-xl
          text-[11px] leading-[1.7] text-white/50

          min-[360px]:text-xs
          min-[390px]:text-[12px]
          min-[430px]:text-[13px]
          min-[480px]:mt-4 min-[480px]:text-sm
          min-[580px]:text-sm
          min-[768px]:mt-5 min-[768px]:text-[15px]
          min-[992px]:text-[13px]
          min-[1050px]:text-[13px]
          min-[1130px]:text-sm
          min-[1200px]:text-[13px]
          min-[1280px]:text-sm
          min-[1400px]:text-base min-[1400px]:leading-[1.8]
        ">
              Great technology begins with a conversation.
              Tell us what you're imagining, and let's explore
              how we can turn it into something real.
            </p>
          </motion.div>

          {/* MAIN CONTACT LAYOUT */}
          <div className="
        grid grid-cols-1 items-stretch
        gap-5

        min-[480px]:gap-6
        min-[580px]:gap-7
        min-[768px]:gap-8
        min-[992px]:grid-cols-[0.95fr_1.05fr] min-[992px]:gap-5
        min-[1050px]:gap-6
        min-[1130px]:gap-7
        min-[1200px]:gap-8
        min-[1280px]:gap-9
        min-[1400px]:gap-10
      ">

            {/* LEFT - ROBOT ASSISTANT */}
            <motion.div
              {...reveal(0.1, -50, 0)}
              className="
            relative flex min-w-0 flex-col
            min-h-[360px]
            overflow-hidden rounded-2xl
            border border-white/10
            bg-[radial-gradient(circle_at_50%_45%,#2a150d_0%,#141012_45%,#0F0F12_80%)]

            min-[390px]:min-h-[390px]
            min-[430px]:min-h-[410px]
            min-[480px]:min-h-[430px]
            min-[580px]:min-h-[460px]
            min-[768px]:min-h-[500px]
            min-[992px]:min-h-[420px]
            min-[1050px]:min-h-[440px]
            min-[1130px]:min-h-[460px]
            min-[1200px]:min-h-[480px]
            min-[1280px]:min-h-[500px]
            min-[1400px]:min-h-[560px]

            min-[768px]:rounded-3xl
          "
            >
              <ContactRobot />

              {/* ROBOT INFORMATION */}
              <div className="
            pointer-events-none absolute left-3 top-3 z-10
            min-[390px]:left-4 min-[390px]:top-4
            min-[580px]:left-5 min-[580px]:top-5
            min-[992px]:left-4 min-[992px]:top-4
            min-[1200px]:left-5 min-[1200px]:top-5
            min-[1400px]:left-6 min-[1400px]:top-6
          ">
                <span className="
              text-[8px] font-bold tracking-[0.2em] text-[#EB5C29]
              min-[390px]:text-[9px]
              min-[580px]:text-[10px]
              min-[992px]:text-[9px]
              min-[1200px]:text-[10px]
            ">
                  STACKENZO AI
                </span>

                <h3 className="
              mt-1 font-semibold text-white
              text-[12px]
              min-[390px]:text-sm
              min-[480px]:text-base
              min-[768px]:text-lg
              min-[992px]:text-[15px]
              min-[1050px]:text-base
              min-[1200px]:text-lg
              min-[1400px]:text-xl
            ">
                  Your ideas, our mission.
                </h3>
              </div>

              {/* BOTTOM STATUS */}
              <div className="
            pointer-events-none absolute bottom-3 left-3 right-3 z-10
            flex items-center justify-between gap-2
            border-t border-white/10 pt-3

            min-[390px]:bottom-4 min-[390px]:left-4 min-[390px]:right-4
            min-[480px]:bottom-5 min-[480px]:left-5 min-[480px]:right-5
            min-[580px]:pt-4
            min-[992px]:bottom-4 min-[992px]:left-4 min-[992px]:right-4
            min-[1200px]:bottom-5 min-[1200px]:left-5 min-[1200px]:right-5
            min-[1400px]:bottom-6 min-[1400px]:left-6 min-[1400px]:right-6
          ">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 min-[480px]:gap-2">
                    <span className="
                  h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-green-400
                  min-[580px]:h-2 min-[580px]:w-2
                " />

                    <span className="
                  text-[8px] font-semibold tracking-[0.1em] text-white/70
                  min-[390px]:text-[9px]
                  min-[480px]:text-[10px]
                  min-[580px]:tracking-[0.13em]
                  min-[992px]:text-[9px]
                  min-[1200px]:text-[10px]
                ">
                      READY TO CONNECT
                    </span>
                  </div>

                  <p className="
                mt-1 text-[9px] text-white/50
                min-[390px]:text-[10px]
                min-[480px]:text-[11px]
                min-[580px]:mt-2 min-[580px]:text-xs
                min-[992px]:text-[10px]
                min-[1200px]:text-xs
              ">
                    Let's create something meaningful.
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="
                block text-[8px] tracking-[0.15em] text-white/45
                min-[480px]:text-[9px]
                min-[580px]:text-[10px]
              ">
                    SYSTEM
                  </span>

                  <span className="
                text-[10px] font-semibold text-[#EB5C29]
                min-[390px]:text-[11px]
                min-[480px]:text-xs
                min-[580px]:text-sm
                min-[992px]:text-xs
                min-[1200px]:text-sm
              ">
                    ONLINE
                  </span>
                </div>
              </div>
            </motion.div>

            {/* RIGHT - CONTACT FORM */}
            <motion.div
              {...reveal(0.2, 50, 0)}
              className="
            min-w-0 rounded-2xl border border-white/10
            bg-[#111114]/80
            p-4 shadow-2xl shadow-black/50 backdrop-blur-xl

            min-[390px]:p-5
            min-[480px]:p-6
            min-[580px]:p-7
            min-[768px]:p-8
            min-[992px]:p-5
            min-[1050px]:p-6
            min-[1130px]:p-7
            min-[1200px]:p-7
            min-[1280px]:p-8
            min-[1400px]:rounded-3xl min-[1400px]:p-10
          "
            >
              {/* FORM HEADING */}
              <div className="
            mb-5
            min-[480px]:mb-6
            min-[768px]:mb-7
            min-[992px]:mb-5
            min-[1200px]:mb-6
            min-[1400px]:mb-8
          ">
                <span className="
              text-[8px] font-bold tracking-[0.2em] text-[#EB5C29]
              min-[390px]:text-[9px]
              min-[480px]:text-[10px]
              min-[580px]:text-[11px]
              min-[992px]:text-[9px]
              min-[1200px]:text-[10px]
            ">
                  START A CONVERSATION
                </span>

                <h3 className="
              mt-2 font-semibold tracking-tight text-white
              text-[clamp(1rem,1.8vw,1.875rem)]

              min-[390px]:text-[1.1rem]
              min-[480px]:text-xl
              min-[580px]:text-[1.4rem]
              min-[768px]:text-2xl
              min-[992px]:text-[1.2rem]
              min-[1050px]:text-[1.25rem]
              min-[1130px]:text-[1.3rem]
              min-[1200px]:text-[1.35rem]
              min-[1280px]:text-[1.4rem]
              min-[1400px]:text-3xl
            ">
                  Tell us about your project.
                </h3>

                <p className="
              mt-2 text-[11px] leading-[1.7] text-white/45
              min-[390px]:text-xs
              min-[480px]:text-[13px]
              min-[580px]:text-sm
              min-[768px]:text-[15px]
              min-[992px]:text-[12px]
              min-[1050px]:text-[12px]
              min-[1130px]:text-[13px]
              min-[1200px]:text-[12px]
              min-[1280px]:text-[13px]
              min-[1400px]:text-sm
            ">
                  Share a few details and let's find the right
                  solution for your requirements.
                </p>
              </div>

              {/* CONTACT FORM */}
              <form
                onSubmit={handleSubmit}
                className="
              space-y-4
              min-[480px]:space-y-5
              min-[768px]:space-y-5
              min-[992px]:space-y-4
              min-[1200px]:space-y-5
            "
              >
                {/* NAME AND COMPANY */}
                <div className="
              grid grid-cols-1 gap-4
              min-[480px]:gap-5
              min-[580px]:grid-cols-2
              min-[992px]:gap-4
              min-[1200px]:gap-5
            ">
                  <div className="min-w-0">
                    <label htmlFor="contact-name" className={labelClass}>
                      Full Name *
                    </label>

                    <input
                      required
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="contact-company" className={labelClass}>
                      Company
                    </label>

                    <input
                      id="contact-company"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Company name"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* EMAIL AND PHONE */}
                <div className="
              grid grid-cols-1 gap-4
              min-[480px]:gap-5
              min-[580px]:grid-cols-2
              min-[992px]:gap-4
              min-[1200px]:gap-5
            ">
                  <div className="min-w-0">
                    <label htmlFor="contact-email" className={labelClass}>
                      Email Address *
                    </label>

                    <input
                      required
                      type="email"
                      id="contact-email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="contact-phone" className={labelClass}>
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* SERVICE SELECTION */}
                <div className="min-w-0">
                  <label htmlFor="contact-service" className={labelClass}>
                    What are you looking for? *
                  </label>

                  <select
                    required
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="" disabled className="bg-[#111114]">
                      Select a service
                    </option>

                    <option value="Enterprise Software Development" className="bg-[#111114]">
                      Enterprise Software Development
                    </option>
                    <option value="AI & Computer Vision" className="bg-[#111114]">
                      AI & Computer Vision
                    </option>
                    <option value="Web & Mobile Applications" className="bg-[#111114]">
                      Web & Mobile Applications
                    </option>
                    <option value="IoT & Research and Development" className="bg-[#111114]">
                      IoT & Research and Development
                    </option>
                    <option value="IT Services" className="bg-[#111114]">
                      IT Services
                    </option>
                    <option value="Other" className="bg-[#111114]">
                      Other
                    </option>
                  </select>
                </div>

                {/* MESSAGE */}
                <div className="min-w-0">
                  <label htmlFor="contact-message" className={labelClass}>
                    Tell us about your project *
                  </label>

                  <textarea
                    required
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about your idea, requirements or challenge..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="
                group relative flex w-full cursor-pointer
                items-center justify-center gap-2 overflow-hidden
                rounded-lg bg-[#EB5C29] px-4 py-3
                text-[11px] font-bold text-white
                transition-all duration-300
                hover:-translate-y-1 hover:bg-[#F36B38]
                hover:shadow-[0_12px_35px_rgba(235,92,41,0.25)]

                min-[390px]:text-xs
                min-[480px]:rounded-xl min-[480px]:py-3.5 min-[480px]:text-[13px]
                min-[580px]:py-4 min-[580px]:text-sm
                min-[768px]:py-5
                min-[992px]:py-3 min-[992px]:text-xs
                min-[1050px]:py-3.5
                min-[1130px]:text-[13px]
                min-[1200px]:py-4
                min-[1280px]:text-sm
                min-[1400px]:py-5
              "
                >
                  <span className="relative z-10">
                    {submitted ? "OPEN EMAIL AGAIN" : "SEND YOUR MESSAGE"}
                  </span>

                  <span className="
                relative z-10 text-base
                transition-transform duration-300
                group-hover:translate-x-2
                min-[580px]:text-xl
              ">
                    <ArrowRight />
                  </span>

                  <span className="
                absolute inset-0 -translate-x-full bg-white/10
                transition-transform duration-500 group-hover:translate-x-0
              " />
                </button>

                {/* EMAIL NOTE */}
                <p className="
              text-center text-[9px] leading-relaxed text-white/45
              min-[390px]:text-[10px]
              min-[480px]:text-[11px]
              min-[580px]:text-xs
              min-[992px]:text-[10px]
              min-[1200px]:text-[11px]
              min-[1400px]:text-xs
            ">
                  Your project details will be prepared in your
                  default email application.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>

  );
}