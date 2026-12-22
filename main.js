/* מעל הלב, the story site.
   lib.js holds three.js, GSAP ScrollTrigger and Lenis. Everything specific to this pendant is here.
   Pictures: "d" = the pendant with diamonds, "p" = without, "m" = a map that says which part each pixel belongs to and where a stone is.
   The map is what lets the page change metal and stones on one part only, on top of real video frames. */
{
const { THREE, gsap, ScrollTrigger, Lenis } = window.LIB;
gsap.registerPlugin(ScrollTrigger);
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const isSmall=()=>innerWidth<821||innerWidth<innerHeight; let small=isSmall();
const STONES=[[0,-2.314,-0.66,5.835,-0.242,-0.97,0,0.436],[0,-2.924,-0.508,6.476,-0.242,-0.97,0,0.443],[0,-3.633,-0.331,7.02,-0.242,-0.97,0,0.456],[0,-4.433,-0.131,7.467,-0.242,-0.97,0,0.474],[0,-5.316,0.089,7.82,-0.242,-0.97,0,0.497],[0,-6.276,0.328,8.082,-0.242,-0.97,0,0.522],[0,-7.305,0.585,8.255,-0.242,-0.97,0,0.547],[0,-8.395,0.856,8.34,-0.242,-0.97,0,0.57],[0,-9.527,1.139,8.271,-0.242,-0.97,0,0.585],[0,-10.382,1.352,7.515,-0.242,-0.97,0,0.589],[0,-10.423,1.362,6.322,-0.242,-0.97,0,0.589],[0,-10.008,1.259,5.19,-0.242,-0.97,0,0.588],[0,-9.489,1.129,4.102,-0.242,-0.97,0,0.585],[0,-8.933,0.99,3.042,-0.242,-0.97,0,0.578],[0,-8.356,0.847,2.01,-0.242,-0.97,0,0.567],[0,-7.772,0.701,1.008,-0.242,-0.97,0,0.555],[0,-7.189,0.556,0.037,-0.242,-0.97,0,0.54],[0,-6.615,0.413,-0.905,-0.242,-0.97,0,0.524],[0,-6.055,0.273,-1.817,-0.242,-0.97,0,0.508],[0,-5.511,0.137,-2.7,-0.242,-0.97,0,0.492],[0,-4.986,0.006,-3.555,-0.242,-0.97,0,0.476],[0,-4.481,-0.119,-4.386,-0.242,-0.97,0,0.461],[0,-3.996,-0.24,-5.192,-0.242,-0.97,0,0.447],[0,-3.532,-0.356,-5.979,-0.242,-0.97,0,0.434],[0,-3.088,-0.467,-6.746,-0.242,-0.97,0,0.423],[0,-2.663,-0.573,-7.499,-0.242,-0.97,0,0.413],[0,-2.256,-0.674,-8.238,-0.242,-0.97,0,0.404],[0,-1.868,-0.771,-8.969,-0.242,-0.97,0,0.398],[0,-1.496,-0.864,-9.693,-0.242,-0.97,0,0.393],[0,-1.142,-0.952,-10.415,-0.242,-0.97,0,0.39],[0,-1.734,1.669,5.835,0.242,0.97,0,0.436],[0,-2.343,1.821,6.476,0.242,0.97,0,0.443],[0,-3.052,1.998,7.02,0.242,0.97,0,0.456],[0,-3.852,2.197,7.467,0.242,0.97,0,0.474],[0,-4.735,2.417,7.82,0.242,0.97,0,0.497],[0,-5.695,2.657,8.082,0.242,0.97,0,0.522],[0,-6.724,2.913,8.255,0.242,0.97,0,0.547],[0,-7.815,3.185,8.34,0.242,0.97,0,0.57],[0,-8.946,3.467,8.271,0.242,0.97,0,0.585],[0,-9.801,3.68,7.515,0.242,0.97,0,0.589],[0,-9.842,3.691,6.322,0.242,0.97,0,0.589],[0,-9.428,3.587,5.19,0.242,0.97,0,0.588],[0,-8.909,3.458,4.102,0.242,0.97,0,0.585],[0,-8.352,3.319,3.042,0.242,0.97,0,0.578],[0,-7.775,3.175,2.01,0.242,0.97,0,0.567],[0,-7.191,3.03,1.008,0.242,0.97,0,0.555],[0,-6.609,2.884,0.037,0.242,0.97,0,0.54],[0,-6.035,2.741,-0.905,0.242,0.97,0,0.524],[0,-5.474,2.602,-1.817,0.242,0.97,0,0.508],[0,-4.93,2.466,-2.7,0.242,0.97,0,0.492],[0,-4.406,2.335,-3.555,0.242,0.97,0,0.476],[0,-3.9,2.209,-4.386,0.242,0.97,0,0.461],[0,-3.416,2.088,-5.192,0.242,0.97,0,0.447],[0,-2.951,1.973,-5.979,0.242,0.97,0,0.434],[0,-2.507,1.862,-6.746,0.242,0.97,0,0.423],[0,-2.082,1.756,-7.499,0.242,0.97,0,0.413],[0,-1.675,1.654,-8.238,0.242,0.97,0,0.404],[0,-1.287,1.558,-8.969,0.242,0.97,0,0.398],[0,-0.916,1.465,-9.693,0.242,0.97,0,0.393],[0,-0.561,1.377,-10.415,0.242,0.97,0,0.39],[1,2.314,-0.66,5.835,0.242,-0.97,0,0.436],[1,2.924,-0.508,6.476,0.242,-0.97,0,0.443],[1,3.633,-0.331,7.02,0.242,-0.97,0,0.456],[1,4.433,-0.131,7.467,0.242,-0.97,0,0.474],[1,5.316,0.089,7.82,0.242,-0.97,0,0.497],[1,6.276,0.328,8.082,0.242,-0.97,0,0.522],[1,7.305,0.585,8.255,0.242,-0.97,0,0.547],[1,8.395,0.856,8.34,0.242,-0.97,0,0.57],[1,9.527,1.139,8.271,0.242,-0.97,0,0.585],[1,10.382,1.352,7.515,0.242,-0.97,0,0.589],[1,10.423,1.362,6.322,0.242,-0.97,0,0.589],[1,10.008,1.259,5.19,0.242,-0.97,0,0.588],[1,9.489,1.129,4.102,0.242,-0.97,0,0.585],[1,8.933,0.99,3.042,0.242,-0.97,0,0.578],[1,8.356,0.847,2.01,0.242,-0.97,0,0.567],[1,7.772,0.701,1.008,0.242,-0.97,0,0.555],[1,7.189,0.556,0.037,0.242,-0.97,0,0.54],[1,6.615,0.413,-0.905,0.242,-0.97,0,0.524],[1,6.055,0.273,-1.817,0.242,-0.97,0,0.508],[1,5.511,0.137,-2.7,0.242,-0.97,0,0.492],[1,4.986,0.006,-3.555,0.242,-0.97,0,0.476],[1,4.481,-0.119,-4.386,0.242,-0.97,0,0.461],[1,3.996,-0.24,-5.192,0.242,-0.97,0,0.447],[1,3.532,-0.356,-5.979,0.242,-0.97,0,0.434],[1,3.088,-0.467,-6.746,0.242,-0.97,0,0.423],[1,2.663,-0.573,-7.499,0.242,-0.97,0,0.413],[1,2.256,-0.674,-8.238,0.242,-0.97,0,0.404],[1,1.868,-0.771,-8.969,0.242,-0.97,0,0.398],[1,1.496,-0.864,-9.693,0.242,-0.97,0,0.393],[1,1.142,-0.952,-10.415,0.242,-0.97,0,0.39],[1,1.734,1.669,5.835,-0.242,0.97,0,0.436],[1,2.343,1.821,6.476,-0.242,0.97,0,0.443],[1,3.052,1.998,7.02,-0.242,0.97,0,0.456],[1,3.852,2.197,7.467,-0.242,0.97,0,0.474],[1,4.735,2.417,7.82,-0.242,0.97,0,0.497],[1,5.695,2.657,8.082,-0.242,0.97,0,0.522],[1,6.724,2.913,8.255,-0.242,0.97,0,0.547],[1,7.815,3.185,8.34,-0.242,0.97,0,0.57],[1,8.946,3.467,8.271,-0.242,0.97,0,0.585],[1,9.801,3.68,7.515,-0.242,0.97,0,0.589],[1,9.842,3.691,6.322,-0.242,0.97,0,0.589],[1,9.428,3.587,5.19,-0.242,0.97,0,0.588],[1,8.909,3.458,4.102,-0.242,0.97,0,0.585],[1,8.352,3.319,3.042,-0.242,0.97,0,0.578],[1,7.775,3.175,2.01,-0.242,0.97,0,0.567],[1,7.191,3.03,1.008,-0.242,0.97,0,0.555],[1,6.609,2.884,0.037,-0.242,0.97,0,0.54],[1,6.035,2.741,-0.905,-0.242,0.97,0,0.524],[1,5.474,2.602,-1.817,-0.242,0.97,0,0.508],[1,4.93,2.466,-2.7,-0.242,0.97,0,0.492],[1,4.406,2.335,-3.555,-0.242,0.97,0,0.476],[1,3.9,2.209,-4.386,-0.242,0.97,0,0.461],[1,3.416,2.088,-5.192,-0.242,0.97,0,0.447],[1,2.951,1.973,-5.979,-0.242,0.97,0,0.434],[1,2.507,1.862,-6.746,-0.242,0.97,0,0.423],[1,2.082,1.756,-7.499,-0.242,0.97,0,0.413],[1,1.675,1.654,-8.238,-0.242,0.97,0,0.404],[1,1.287,1.558,-8.969,-0.242,0.97,0,0.398],[1,0.916,1.465,-9.693,-0.242,0.97,0,0.393],[1,0.561,1.377,-10.415,-0.242,0.97,0,0.39],[2,1.92,1.11,15.166,0.461,0.861,0.216,0.262],[2,1.92,-1.11,15.166,0.461,-0.861,0.216,0.262],[2,-1.92,1.11,15.166,-0.461,0.861,0.216,0.262],[2,-1.92,-1.11,15.166,-0.461,-0.861,0.216,0.262],[2,1.344,1.521,15.038,0.226,0.935,0.274,0.262],[2,1.344,-1.521,15.038,0.226,-0.935,0.274,0.262],[2,-1.344,1.521,15.038,-0.226,0.935,0.274,0.262],[2,-1.344,-1.521,15.038,-0.226,-0.935,0.274,0.262],[2,0.768,1.718,14.91,0.077,0.978,0.195,0.262],[2,0.768,-1.718,14.91,0.077,-0.978,0.195,0.262],[2,-0.768,1.718,14.91,-0.077,0.978,0.195,0.262],[2,-0.768,-1.718,14.91,-0.077,-0.978,0.195,0.262],[2,0.192,1.463,14.846,-0.474,0.822,-0.317,0.262],[2,0.192,-1.463,14.846,-0.474,-0.822,-0.317,0.262],[2,-0.192,1.463,14.846,0.474,0.822,-0.317,0.262],[2,-0.192,-1.463,14.846,0.474,-0.822,-0.317,0.262],[2,0.832,1.829,13.63,-0.447,0.89,-0.088,0.262],[2,0.832,-1.829,13.63,-0.447,-0.89,-0.088,0.262],[2,-0.832,1.829,13.63,0.447,0.89,-0.088,0.262],[2,-0.832,-1.829,13.63,0.447,-0.89,-0.088,0.262],[2,1.408,1.978,13.758,0.103,0.995,0.001,0.262],[2,1.408,-1.978,13.758,0.103,-0.995,0.001,0.262],[2,-1.408,1.978,13.758,-0.103,0.995,0.001,0.262],[2,-1.408,-1.978,13.758,-0.103,-0.995,0.001,0.262],[2,1.984,1.81,13.886,0.215,0.96,0.18,0.262],[2,1.984,-1.81,13.886,0.215,-0.96,0.18,0.262],[2,-1.984,1.81,13.886,-0.215,0.96,0.18,0.262],[2,-1.984,-1.81,13.886,-0.215,-0.96,0.18,0.262],[2,2.56,1.484,14.142,0.295,0.908,0.297,0.262],[2,2.56,-1.484,14.142,0.295,-0.908,0.297,0.262],[2,-2.56,1.484,14.142,-0.295,0.908,0.297,0.262],[2,-2.56,-1.484,14.142,-0.295,-0.908,0.297,0.262],[2,3.392,1.269,13.31,0.228,0.856,0.464,0.262],[2,3.392,-1.269,13.31,0.228,-0.856,0.464,0.262],[2,-3.392,1.269,13.31,-0.228,0.856,0.464,0.262],[2,-3.392,-1.269,13.31,-0.228,-0.856,0.464,0.262],[2,3.52,1.367,12.734,0.343,0.938,-0.045,0.262],[2,3.52,-1.367,12.734,0.343,-0.938,-0.045,0.262],[2,-3.52,1.367,12.734,-0.343,0.938,-0.045,0.262],[2,-3.52,-1.367,12.734,-0.343,-0.938,-0.045,0.262],[2,2.496,1.954,12.158,0.184,0.982,0.051,0.262],[2,2.496,-1.954,12.158,0.184,-0.982,0.051,0.262],[2,-2.496,1.954,12.158,-0.184,0.982,0.051,0.262],[2,-2.496,-1.954,12.158,-0.184,-0.982,0.051,0.262],[2,2.048,2.026,12.542,-0.057,0.994,-0.092,0.262],[2,2.048,-2.026,12.542,-0.057,-0.994,-0.092,0.262],[2,-2.048,2.026,12.542,0.057,0.994,-0.092,0.262],[2,-2.048,-2.026,12.542,0.057,-0.994,-0.092,0.262],[2,1.472,1.908,12.478,-0.175,0.981,-0.082,0.262],[2,1.472,-1.908,12.478,-0.175,-0.981,-0.082,0.262],[2,-1.472,1.908,12.478,0.175,0.981,-0.082,0.262],[2,-1.472,-1.908,12.478,0.175,-0.981,-0.082,0.262],[2,1.216,1.631,11.966,-0.329,0.909,-0.257,0.262],[2,1.216,-1.631,11.966,-0.329,-0.909,-0.257,0.262],[2,-1.216,1.631,11.966,0.329,0.909,-0.257,0.262],[2,-1.216,-1.631,11.966,0.329,-0.909,-0.257,0.262],[2,1.28,1.486,11.39,-0.415,0.904,-0.106,0.262],[2,1.28,-1.486,11.39,-0.415,-0.904,-0.106,0.262],[2,-1.28,1.486,11.39,0.415,0.904,-0.106,0.262],[2,-1.28,-1.486,11.39,0.415,-0.904,-0.106,0.262],[2,1.664,1.722,10.942,-0.348,0.937,-0.028,0.262],[2,1.664,-1.722,10.942,-0.348,-0.937,-0.028,0.262],[2,-1.664,1.722,10.942,0.348,0.937,-0.028,0.262],[2,-1.664,-1.722,10.942,0.348,-0.937,-0.028,0.262],[2,2.176,1.909,10.558,-0.235,0.971,-0.031,0.262],[2,2.176,-1.909,10.558,-0.235,-0.971,-0.031,0.262],[2,-2.176,1.909,10.558,0.235,0.971,-0.031,0.262],[2,-2.176,-1.909,10.558,0.235,-0.971,-0.031,0.262],[2,2.752,2.008,10.366,0.111,0.99,0.091,0.262],[2,2.752,-2.008,10.366,0.111,-0.99,0.091,0.262],[2,-2.752,2.008,10.366,-0.111,0.99,0.091,0.262],[2,-2.752,-2.008,10.366,-0.111,-0.99,0.091,0.262],[2,3.328,1.842,10.366,0.26,0.966,0.002,0.262],[2,3.328,-1.842,10.366,0.26,-0.966,0.002,0.262],[2,-3.328,1.842,10.366,-0.26,0.966,0.002,0.262],[2,-3.328,-1.842,10.366,-0.26,-0.966,0.002,0.262],[2,3.84,1.526,10.686,0.453,0.89,0.043,0.262],[2,3.84,-1.526,10.686,0.453,-0.89,0.043,0.262],[2,-3.84,1.526,10.686,-0.453,0.89,0.043,0.262],[2,-3.84,-1.526,10.686,-0.453,-0.89,0.043,0.262],[2,2.944,1.924,11.582,0.274,0.947,-0.17,0.262],[2,2.944,-1.924,11.582,0.274,-0.947,-0.17,0.262],[2,-2.944,1.924,11.582,-0.274,0.947,-0.17,0.262],[2,-2.944,-1.924,11.582,-0.274,-0.947,-0.17,0.262],[2,1.856,1.942,9.342,-0.201,0.969,0.147,0.262],[2,1.856,-1.942,9.342,-0.201,-0.969,0.147,0.262],[2,-1.856,1.942,9.342,0.201,0.969,0.147,0.262],[2,-1.856,-1.942,9.342,0.201,-0.969,0.147,0.262],[2,1.344,1.668,9.598,-0.33,0.94,0.083,0.262],[2,1.344,-1.668,9.598,-0.33,-0.94,0.083,0.262],[2,-1.344,1.668,9.598,0.33,0.94,0.083,0.262],[2,-1.344,-1.668,9.598,0.33,-0.94,0.083,0.262],[2,2.368,2.018,9.086,0.054,0.996,-0.065,0.262],[2,2.368,-2.018,9.086,0.054,-0.996,-0.065,0.262],[2,-2.368,2.018,9.086,-0.054,0.996,-0.065,0.262],[2,-2.368,-2.018,9.086,-0.054,-0.996,-0.065,0.262],[2,2.944,1.884,9.022,0.232,0.971,-0.058,0.262],[2,2.944,-1.884,9.022,0.232,-0.971,-0.058,0.262],[2,-2.944,1.884,9.022,-0.232,0.971,-0.058,0.262],[2,-2.944,-1.884,9.022,-0.232,-0.971,-0.058,0.262],[2,3.52,1.578,9.086,0.378,0.888,-0.263,0.262],[2,3.52,-1.578,9.086,0.378,-0.888,-0.263,0.262],[2,-3.52,1.578,9.086,-0.378,0.888,-0.263,0.262],[2,-3.52,-1.578,9.086,-0.378,-0.888,-0.263,0.262],[2,3.52,1.119,7.998,0.413,0.91,0.039,0.262],[2,3.52,-1.119,7.998,0.413,-0.91,0.039,0.262],[2,-3.52,1.119,7.998,-0.413,0.91,0.039,0.262],[2,-3.52,-1.119,7.998,-0.413,-0.91,0.039,0.262],[2,2.368,1.69,7.486,0.331,0.895,-0.3,0.262],[2,2.368,-1.69,7.486,0.331,-0.895,-0.3,0.262],[2,-2.368,1.69,7.486,-0.331,0.895,-0.3,0.262],[2,-2.368,-1.69,7.486,-0.331,-0.895,-0.3,0.262],[2,2.496,1.246,6.91,0.14,0.881,-0.452,0.262],[2,2.496,-1.246,6.91,0.14,-0.881,-0.452,0.262],[2,-2.496,1.246,6.91,-0.14,0.881,-0.452,0.262],[2,-2.496,-1.246,6.91,-0.14,-0.881,-0.452,0.262],[2,1.472,1.492,6.462,0.264,0.884,-0.386,0.262],[2,1.472,-1.492,6.462,0.264,-0.884,-0.386,0.262],[2,-1.472,1.492,6.462,-0.264,0.884,-0.386,0.262],[2,-1.472,-1.492,6.462,-0.264,-0.884,-0.386,0.262],[2,1.088,1.823,6.91,0.114,0.976,-0.185,0.262],[2,1.088,-1.823,6.91,0.114,-0.976,-0.185,0.262],[2,-1.088,1.823,6.91,-0.114,0.976,-0.185,0.262],[2,-1.088,-1.823,6.91,-0.114,-0.976,-0.185,0.262],[2,0.576,1.749,7.166,-0.533,0.828,0.174,0.262],[2,0.576,-1.749,7.166,-0.533,-0.828,0.174,0.262],[2,-0.576,1.749,7.166,0.533,0.828,0.174,0.262],[2,-0.576,-1.749,7.166,0.533,-0.828,0.174,0.262],[2,1.344,1.994,8.126,-0.196,0.975,-0.107,0.262],[2,1.344,-1.994,8.126,-0.196,-0.975,-0.107,0.262],[2,-1.344,1.994,8.126,0.196,0.975,-0.107,0.262],[2,-1.344,-1.994,8.126,0.196,-0.975,-0.107,0.262],[2,0.896,1.635,8.51,-0.416,0.844,0.338,0.262],[2,0.896,-1.635,8.51,-0.416,-0.844,0.338,0.262],[2,-0.896,1.635,8.51,0.416,0.844,0.338,0.262],[2,-0.896,-1.635,8.51,0.416,-0.844,0.338,0.262],[2,1.92,1.945,7.934,0.147,0.989,0.02,0.262],[2,1.92,-1.945,7.934,0.147,-0.989,0.02,0.262],[2,-1.92,1.945,7.934,-0.147,0.989,0.02,0.262],[2,-1.92,-1.945,7.934,-0.147,-0.989,0.02,0.262],[2,0.448,1.084,5.822,-0.012,0.903,-0.43,0.262],[2,0.448,-1.084,5.822,-0.012,-0.903,-0.43,0.262],[2,-0.448,1.084,5.822,0.012,0.903,-0.43,0.262],[2,-0.448,-1.084,5.822,0.012,-0.903,-0.43,0.262]];                          // every stone: part, place, direction, size (mm)
const TAU=Math.PI*2, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t, smooth=t=>{t=clamp(t);return t*t*t*(t*(6*t-15)+10)};

/* ---------- the two moves: a full turn, and the take-apart into 7 7 0 ---------- */
const step=small?2:1;
// big screens get a second set of frames, 1080 pixels high instead of 720; everything else on the page works in proportions, so nothing more changes. The part map stays light: it only says where, not how it looks
const HD=!small&&!/[?&]sd\b/.test(location.search)&&(innerHeight*Math.min(devicePixelRatio,1.75)>800||/[?&]hd\b/.test(location.search)), hx=HD?'hd':'', near2=small?18:HD?14:30;
const SEQ={ t:{name:'turn'+hx,n:180,w:520,h:720,loop:true,keep:near2}, r:{name:'open'+hx,n:144,w:900,h:720,loop:false,keep:near2} };
const packs=+document.documentElement.dataset.packs||0, open={};
async function frame(seq,l,i){ const S=SEQ[seq]; if(!packs)return (await fetch(`assets/${l==='m'?S.name.replace('hd',''):S.name}-${l}/f${String(i).padStart(3,'0')}.webp`)).blob();
  const q=i%6?S.n/6+i-(i/6|0)-1:i/6, p=q/packs|0, k=`${l==='m'?S.name.replace('hd',''):S.name}-${l}-${p}`;   /* every 6th frame sits in the first pack, so a rough turn is ready early */ open[k]=open[k]||fetch(`assets/${k}.json`).then(r=>r.json());
  const b=atob((await open[k])[q%packs]); return new Blob([Uint8Array.from(b,c=>c.charCodeAt(0))],{type:'image/webp'}); }
const blobs=new Map(), bmp=new Map(), busy=new Set(), key=(s,l,i)=>s+l+i;
const at=(S,i)=>S.loop?((i%S.n)+S.n)%S.n:clamp(i,0,S.n-step);
async function decode(s,l,i){ const k=key(s,l,i), S=SEQ[s]; if(bmp.has(k)||busy.has(k)||busy.size>14||!blobs.has(k))return; busy.add(k);
  const o={premultiplyAlpha:'premultiply',imageOrientation:'flipY'}; if(small){o.resizeWidth=S.w*.75|0;o.resizeHeight=S.h*.75|0;o.resizeQuality='high'}
  bmp.set(k,Object.assign(await createImageBitmap(blobs.get(k),o),{s,l,i})); busy.delete(k); }
function near(s,l,c){ const S=SEQ[s]; for(let d=0;d<S.n;d+=step)for(const i of [at(S,c+d),at(S,c-d)])if(bmp.has(key(s,l,i)))return i; return -1; }
function trim(s,c){ const S=SEQ[s]; for(const [k,b] of bmp)if(b.s===s){ const d=S.loop?Math.min(at(S,b.i-c),at(S,c-b.i)):Math.abs(b.i-c); if(d>S.keep*step){ b.close(); bmp.delete(k);} } }
const got={}; function fetchSet(s,l,first){ if(got[s+l])return got[s+l]; const S=SEQ[s], all=[...Array(S.n/step).keys()].map(k=>k*step), a=all.filter(i=>i%(step*first)==0), b=all.filter(i=>i%(step*first)!=0);
  const get=async i=>{ try{ blobs.set(key(s,l,i),await frame(s,l,i)); }catch(e){ console.warn('frame did not load',s,l,i,e.message); } tick&&tick(); };
  return got[s+l]=(async()=>{ await Promise.all(a.map(get)); (async()=>{ for(let k=0;k<b.length;k+=8)await Promise.all(b.slice(k,k+8).map(get)); })(); })(); }
let tick=null;

/* ---------- what each part is made of ---------- */
const METAL={ yellow:{t:'זהב צהוב',c:'#e7bf63',v:[1,1,1,0]}, white:{t:'זהב לבן',c:'#d9dce1',v:[.93,.945,.97,1]}, rose:{t:'זהב ורוד',c:'#e3a48c',v:[1,.755,.65,1]}, black:{t:'רודיום שחור',c:'#3b3d44',v:[.36,.37,.41,2]} };
const GEM={ none:{t:'בלי',c:'transparent',v:[1,1,1,0]}, diamond:{t:'יהלומים',c:'#f4f8ff',v:[1,1,1,1]}, sapphire:{t:'ספיר',c:'#1c4be0',v:[.10,.24,1,2]}, ruby:{t:'אודם',c:'#c40c33',v:[.95,.025,.11,2]}, emerald:{t:'ברקת',c:'#0c8a58',v:[.03,.66,.36,2]} };
const PART=[['L','ה־7 המלוטש'],['R','ה־7 המוברש'],['B','המוח']];
const cfg={L:{m:'yellow',g:'diamond'},R:{m:'yellow',g:'diamond'},B:{m:'yellow',g:'diamond'}};
const live={L:{m:[1,1,1,0],g:[1,1,1,1]},R:{m:[1,1,1,0],g:[1,1,1,1]},B:{m:[1,1,1,0],g:[1,1,1,1]}};   // eased towards cfg

/* ---------- three.js stage ---------- */
const gl=new THREE.WebGLRenderer({canvas:$('#gl'),alpha:true,antialias:false,powerPreference:'high-performance'});
gl.outputColorSpace=THREE.LinearSRGBColorSpace; gl.setPixelRatio(Math.min(devicePixelRatio,small?2:1.75));
const scene=new THREE.Scene(), cam=new THREE.OrthographicCamera(-1,1,1,-1,-2000,2000);
const over={transparent:true,depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor};
const tex=()=>{const t=new THREE.Texture();t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=false;t.premultiplyAlpha=false;t.colorSpace=THREE.NoColorSpace;return t};
const V4=()=>new THREE.Vector4(1,1,1,0);
const shared={bg:{value:new THREE.Color()},mL:{value:V4()},mR:{value:V4()},mB:{value:V4()},gL:{value:V4()},gR:{value:V4()},gB:{value:V4()},war:{value:0},flow:{value:0},lit:{value:new THREE.Vector3(1,1,1)}};
function plane(s){ const u={o:{value:0},m:{value:0},...shared}; for(const k of ['d0','d1','p0','p1','m0','m1'])u[k]={value:tex()};
  const mat=new THREE.ShaderMaterial({...over,uniforms:u,
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;uniform sampler2D d0,d1,p0,p1,m0,m1;uniform float m,o,war,flow;uniform vec3 bg,lit;uniform vec4 mL,mR,mB,gL,gR,gB;
   const vec3 Y=vec3(.30,.59,.11);
   vec3 metal(vec3 c,vec4 t){ if(t.a<.01)return c; float l=c.r, g=l;                       // the red channel of gold is close to pure light
     float dark=clamp(t.a-1.,0.,1.); g=mix(l,pow(l,1.45),dark); float h=smoothstep(.80,1.,l);
     return mix(c,mix(t.rgb*g*1.03,vec3(l),h*.75),min(t.a,1.)); }
   vec3 gem(vec3 c,vec4 t){ float l=dot(c,Y); vec3 w=mix(vec3(l),c,.45)*vec3(.985,1.,1.03); w=mix(w,w*w*(3.-2.*w),.55)*1.06;   // clear, white, a little more contrast
     float k=clamp(t.a-1.,0.,1.); return mix(w,t.rgb*(.05+1.25*pow(l,1.25))+pow(l,4.)*.55,k); }
   void main(){ vec4 D=mix(texture2D(d0,v),texture2D(d1,v),m), P=mix(texture2D(p0,v),texture2D(p1,v),m); vec3 M=mix(texture2D(m0,v),texture2D(m1,v),m).rgb;
     float sum=M.r+M.g+M.b; vec3 w=sum>.04?M/sum:vec3(0.,0.,1.); float isStone=smoothstep(.62,.88,sum);
     float on=clamp(gL.a,0.,1.)*w.r+clamp(gR.a,0.,1.)*w.g+clamp(gB.a,0.,1.)*w.b; if(P.a<.001)on=1.; vec4 c=mix(P,D,on); if(c.a<.002)discard; vec3 q=c.rgb/c.a;
     float s=isStone*on, y=1.-v.y, front=mix(-.12,1.16,flow), won=1.-smoothstep(front-.10,front,y), wave=exp(-pow((y-front+.05)/.045,2.))*step(.001,flow)*step(flow,.999);
     vec4 M4=mL*w.r+mR*w.g+mB*w.b, G4=gL*w.r+gR*w.g+gB*w.b;
     float a=war*(1.-won)*(1.-w.b); vec3 side=normalize(w+.0001).r>normalize(w+.0001).g?vec3(.08,.24,1.):vec3(.95,.025,.10);
     vec3 mt=metal(q,M4), st=gem(q,G4); {float l=dot(q,Y);st=mix(st,side*(.05+1.25*pow(l,1.25))+pow(l,4.)*.55,a);}
     mt=mix(mt,mt*mix(vec3(1.),side*1.5+.25,.9),a*(1.-on)*.9);                                  // no stones: the metal itself takes the colour
     vec3 r=mix(mt,st*(1.+wave*1.6),s); r+=wave*(1.-s)*q*.35;
     float part=dot(w,lit); r*=mix(.34,1.,part);
     float l=dot(r,Y); r+=bg*.16*(1.-smoothstep(.05,.5,l))*(1.-s);                              // dark reflections pick up the colour of the room
     gl_FragColor=vec4(r*c.a,c.a)*o; }`});
  const M=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat); M.renderOrder=2; scene.add(M); return {s,mesh:M,u}; }
const PL={t:plane('t'),r:plane('r')}; PL.r.mesh.renderOrder=3;
const blank=(()=>{const c=document.createElement('canvas');c.width=c.height=1;return c})();
// a few textures per layer, reused: a frame that is already on the graphics card is not sent again
const pool={}; let clockT=0; function texOf(l,k,b){ if(!b)return none; const P=pool[l]=pool[l]||new Map(); let t=P.get(k); if(!t){ if(P.size<7)t=tex(); else { let o=null; for(const [q,v] of P)if(!o||v.at<o[1].at)o=[q,v]; P.delete(o[0]); t=o[1]; } t.image=b; t.needsUpdate=true; P.set(k,t); } t.at=++clockT; return t; } const none=tex(); none.image=blank; none.needsUpdate=true;

// gold dust with depth
const N=small?60:170, pos=new Float32Array(N*3), sd=new Float32Array(N*2);
for(let i=0;i<N;i++){pos.set([Math.random()-.5,Math.random()-.5,Math.random()],i*3);sd.set([Math.random(),Math.random()],i*2)}
const dg=new THREE.BufferGeometry(); dg.setAttribute('position',new THREE.BufferAttribute(pos,3)); dg.setAttribute('s',new THREE.BufferAttribute(sd,2));
const dm=new THREE.ShaderMaterial({...over,uniforms:{t:{value:0},y:{value:0},w:{value:1},h:{value:1},k:{value:new THREE.Vector2()},o:{value:1},r:{value:1}},
 vertexShader:`attribute vec2 s;uniform float t,y,w,h,r;uniform vec2 k;varying float a;
 void main(){float z=position.z,d=mix(.25,1.5,z);vec2 p=vec2(position.x+sin(t*.12+s.x*40.)*.012,fract(position.y+.5+y*d+t*.004*d)-.5);
 p=p*vec2(w,h)*1.1+k*d*26.;a=mix(.18,.85,z)*(.55+.45*sin(t*(.5+s.y)+s.x*60.));gl_Position=projectionMatrix*viewMatrix*vec4(p,0.,1.);gl_PointSize=r*mix(1.6,6.4,z*z);}`,
 fragmentShader:`varying float a;uniform float o;void main(){float d=length(gl_PointCoord-.5);float q=smoothstep(.5,.05,d)*a*o;gl_FragColor=vec4(vec3(1.,.80,.42)*q,q);}`});
const dust=new THREE.Points(dg,dm); dust.renderOrder=1; dust.frustumCulled=false; if(!calm)scene.add(dust);

/* ---------- live sparkle: every stone has its real place in space, and flashes when it turns through a light ---------- */
const NS=STONES.length, gp=new Float32Array(NS*3), gc=new Float32Array(NS*4);
const gg=new THREE.BufferGeometry(); gg.setAttribute('position',new THREE.BufferAttribute(gp,3)); gg.setAttribute('c',new THREE.BufferAttribute(gc,4));
const gm=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,
 uniforms:{r:{value:1}},vertexShader:`attribute vec4 c;uniform float r;varying vec3 k;varying float i;void main(){k=c.rgb;i=c.a;gl_Position=projectionMatrix*viewMatrix*vec4(position.xy,0.,1.);gl_PointSize=i>.02?position.z*r:0.;}`,
 fragmentShader:`varying vec3 k;varying float i;void main(){vec2 p=(gl_PointCoord-.5)*2.;float d=length(p);
 float core=exp(-d*d*42.)*1.3,halo=exp(-d*d*7.)*.16;vec2 a=abs(p);float ray=exp(-a.y*46.)*exp(-a.x*4.6)+exp(-a.x*46.)*exp(-a.y*4.6);
 vec3 fire=.5+.5*cos(6.283*(d*1.25+vec3(0.,.33,.67))+atan(p.y,p.x));float e=smoothstep(1.,.55,d);
 gl_FragColor=vec4((vec3(1.)*core+k*halo+mix(k,fire,.45)*ray*.8)*i*e,0.);}`});
const glints=new THREE.Points(gg,gm); glints.renderOrder=5; glints.frustumCulled=false; scene.add(glints);
const rnd=k=>{const x=Math.sin(k*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const ph=STONES.map((_,k)=>[rnd(k)*TAU,rnd(k+500)*TAU,rnd(k+900)*TAU,7+rnd(k+77)*7,3+rnd(k+33)*6]);
const F=85/36*1280, CZ=10.75, YAW=14*Math.PI/180;
const turnZ=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
// the same poses as in the Blender file (pendant2.py, "reveal")
function pose(part,t){ const e=(a,b)=>smooth((t-a)/(b-a)), A=e(.03,.40), B=e(.36,.90), Q=e(.34,.86), root=-16*Math.PI/180*A*(1-e(.34,.72)), z7=mix(mix(-1.4,-2.6,A),1.6,B);
  if(part===1)return{c:[5.4,0,-1.4],p:[mix(mix(5.4,8,A),-1.9,B),6*A*(1-B),z7],a:-YAW*Q,s:mix(1,.82,B),root};
  if(part===0)return{c:[-5.4,0,-1.4],p:[mix(mix(-5.4,-8,A),-12,B),-2*A*(1-B),z7],a:YAW*Q+Math.PI*Q,s:mix(1,.82,B),root};
  return{c:[0,0,CZ],p:[mix(0,11,B),-9*A*(1-B)-10*B*(1-B),mix(mix(CZ,CZ+1.2,A),1.6,B)],a:0,s:mix(1,1.46,B),root}; }
function sparkle(now,rv,cx,cy,k){ let D=150,zc=2.6,P=null,ang=st.f/180*TAU; if(rv){ const t=st.r/143, q=smooth((t-.40)/.52); D=mix(150,122,q); zc=mix(2.6,1.6,q); P=[0,1,2].map(i=>pose(i,t)); ang=t*5; }
  const spin=ang*1.0+ptr.x*.55, tw=calm?0:now*.42, big=small?.82:1;
  for(let i=0;i<NS;i++){ const s=STONES[i], part=s[0], n='LRB'[part]; let x=s[1],y=s[2],z=s[3],nx=s[4],ny=s[5],R=s[7],hide=0;
    if(P){ const p=P[part]; let q=turnZ((x-p.c[0])*p.s,(y-p.c[1])*p.s,p.a); x=q[0]+p.p[0];y=q[1]+p.p[1];z=(z-p.c[2])*p.s+p.p[2]; [nx,ny]=turnZ(nx,ny,p.a); [x,y]=turnZ(x,y,p.root); [nx,ny]=turnZ(nx,ny,p.root); R*=p.s;
      if(part!==2){ const b=P[2], bx=turnZ(b.p[0],b.p[1],b.root)[0]; hide=Math.hypot((x-bx)/(4.5*b.s),(z-b.p[2])/(5.4*b.s))<1?1:0; } }
    else { [x,y]=turnZ(x,y,ang); [nx,ny]=turnZ(nx,ny,ang); if(part!==2)hide=Math.hypot(x/4.4,(z-CZ)/5.3)<1?1:0; }
    const face=-ny, on=Math.min(1,live[n].g[3]), h=ph[i]; let I=0;
    if(face>.12&&!hide&&on>.02){ const a=spin*h[3], b=spin*h[4];
      I=Math.pow(Math.max(0,Math.cos(a+h[0]+tw)),70)+.85*Math.pow(Math.max(0,Math.cos(b*1.7-h[1]+tw*.6+ptr.y)),90)+.6*Math.pow(Math.max(0,Math.cos(a*2.3+h[2]-tw*.8)),120); I=Math.min(1.25,I)*Math.min(1,face*1.6)*on*(part===2?.8:1); }
    const f=F/(D+y); gp[i*3]=cx+x*f*k; gp[i*3+1]=cy+(z-zc)*f*k; gp[i*3+2]=(16+46*I)*k*big*(.55+.75*R/.5)*1.25;
    const g=live[n].g, col=Math.max(0,g[3]-1); let c0=mix(1,g[0]*.8+.35,col),c1=mix(1,g[1]*.8+.35,col),c2=mix(1,g[2]*.8+.35,col); const yy=1-(((z-zc)*f)/720+.5), won=1-clamp((yy-(mix(-.12,1.16,st.flow)-.1))/.1), a=st.war*(1-won)*(part===2?0:1);
    if(a>0){ const S=part===0?[.35,.5,1]:[1,.32,.36]; c0=mix(c0,S[0],a);c1=mix(c1,S[1],a);c2=mix(c2,S[2],a); }
    const wave=st.flow>.001&&st.flow<.999?Math.exp(-Math.pow((yy-mix(-.12,1.16,st.flow)+.05)/.04,2)):0; I=Math.max(I,wave*.95*on*(face>.12&&!hide?1:0)); if(wave>.3)gp[i*3+2]*=1+wave*.35;
    gc[i*4]=c0;gc[i*4+1]=c1;gc[i*4+2]=c2;gc[i*4+3]=I*st.o*(document.body.classList.contains('day')?0:1); }
  gg.attributes.position.needsUpdate=true; gg.attributes.c.needsUpdate=true; }

/* ---------- one state object, driven by the scroll ---------- */
const st={f:0,r:0,rv:0,x:0,y:0,s:1,o:1,d:1,war:0,flow:0,own:0,la:1,lb:1}, ca={r:124,g:14,b:29}, cb={r:124,g:14,b:29}; let W,H,spin=0,vel=0,grab=false,idle=0,still=1,last=0;
const col=h=>{const n=parseInt(h.slice(1),16);return{r:n>>16,g:n>>8&255,b:n&255}};
function resize(){ W=innerWidth; H=$('#gl').clientHeight||innerHeight; small=isSmall(); gl.setSize(W,H,false);
  cam.left=-W/2;cam.right=W/2;cam.top=H/2;cam.bottom=-H/2;cam.updateProjectionMatrix(); dm.uniforms.w.value=W;dm.uniforms.h.value=H;dm.uniforms.r.value=gm.uniforms.r.value=gl.getPixelRatio(); }
const base=()=>small?Math.min(H*.60,W*1.22):H;
function build(){ ScrollTrigger.getAll().forEach(t=>t.kill()); const S=$$('.stage>section'), tl=gsap.timeline({defaults:{ease:'none'}}), vh=innerHeight;
  const L=small?0:-.215, R=small?0:.215, sc=small?1:.94, end=small?Math.min(1,W*.90/(base()*1.21)):Math.min(.86,W*.80/(H*1.21));
  // where every chapter wants the pendant: colours left and right, turn on arrival and on leaving, x, y, size
  const K=[
   {a:'#7c0e1d',b:'#7c0e1d',f:[0,8],x:0,s:small?1.08:1},
   {a:'#0f2f86',b:'#8a0f22',f:[0,5],x:0,s:small?1:.96,war:1},
   {a:'#3d1440',b:'#3d1440',f:[82,98],x:R,s:sc,war:1},
   {a:'#0d2658',b:'#0d2658',f:[150,158],x:L,s:small?1.25:1.5,war:1},
   {a:'#0b1d49',b:'#0b1d49',f:[180,186],x:L,s:sc,war:1},
   {a:'#091433',b:'#091433',f:[180,180],x:0,s:sc},
   {a:'#10295c',b:'#10295c',f:[180,187],x:R,s:sc},
   {a:'#27407c',b:'#27407c',f:[180,180],x:L*.86,s:small?.86:.9}];
  let t=0; Object.assign(st,{f:0,r:0,rv:0,x:0,y:0,s:K[0].s,o:1,d:1,war:0,flow:0,own:0}); Object.assign(ca,col(K[0].a)); Object.assign(cb,col(K[0].b));
  K.forEach((k,i)=>{ const dwell=S[i].offsetHeight-vh;
    if(i){ const e='sine.inOut';
      tl.to(st,{x:k.x,s:k.s,y:0,duration:vh,ease:e},t).to(ca,{...col(k.a),duration:vh*.8,ease:e},t+vh*.1).to(cb,{...col(k.b),duration:vh*.8,ease:e},t+vh*.1);
      if(i!==6)tl.to(st,{f:k.f[0],duration:vh,ease:e},t);
      if(i===1)tl.to(st,{war:1,duration:vh*.45},t+vh*.45);
      if(i===3)tl.to(st,{o:0,duration:vh*.3},t+vh*.62).to('.brain',{opacity:1,duration:vh*.34},t+vh*.58);
      if(i===4)tl.to('.brain',{opacity:0,duration:vh*.3},t+vh*.05).to(st,{o:1,duration:vh*.34},t+vh*.24);
      if(i===5)tl.to(st,{war:0,duration:1},t).to(st,{rv:1,duration:vh*.12},t+vh*.88).fromTo('.again',{opacity:0},{opacity:1,duration:vh*.25},t+vh*.7);
      if(i===6)tl.fromTo('.num770',{opacity:1},{opacity:0,duration:vh*.22,immediateRender:false},t).to(st,{r:0,duration:vh*.95,ease:e},t).to(st,{rv:0,duration:vh*.05},t+vh*.95);
      if(i===7)tl.to(st,{own:1,duration:vh*.2},t+vh*.7);
      t+=vh; }
    if(i<5||i===6)tl.to(st,{f:k.f[1],duration:dwell},t);
    if(i===2)tl.fromTo('.seven li',{opacity:.16},{opacity:1,duration:dwell*.1,stagger:dwell*.1},t+dwell*.02);
    if(i===3)tl.fromTo('.chabad span',{opacity:.16},{opacity:1,duration:dwell*.2,stagger:dwell*.24},t+dwell*.02);
    if(i===4)tl.to(st,{flow:1,duration:dwell*.8},t+dwell*.05);
    if(i===5)tl.to('.again',{opacity:0,duration:dwell*.05},t+dwell*.10).to(st,{r:143,duration:dwell*.58},t+dwell*.06).to(st,{s:end,y:small?.04:.10,duration:dwell*.34,ease:'sine.inOut'},t+dwell*.26)
      .fromTo('.num770',{opacity:0},{opacity:1,duration:dwell*.08},t+dwell*.64).fromTo('.sum span',{opacity:.14},{opacity:1,duration:dwell*.05,stagger:dwell*.06},t+dwell*.70);
    t+=dwell; });
  tl.to({}, {duration:vh}, t); t+=vh;
  ScrollTrigger.create({animation:tl,trigger:'main',start:0,end:()=>t,scrub:true}); }
const ptr={x:0,y:0,tx:0,ty:0}; addEventListener('pointermove',e=>{ptr.tx=e.clientX/innerWidth-.5;ptr.ty=.5-e.clientY/innerHeight});

function show(s,g,op,x,y,h){ const S=SEQ[s], p=PL[s]; p.mesh.visible=op>.001; if(!p.mesh.visible)return; g/=step; if(Math.abs(g-(p.g||0))>.01)p.way=g<(p.g||0)?-1:1; p.g=g; const way=p.way||1, lo=Math.floor(g), i=at(S,lo*step), j=at(S,i+step); let m=g-lo; m=mix(m,Math.round(m),still);
  const plain=PART.some(q=>live[q[0]].g[3]<.995), L=plain?['d','p','m']:['d','m'];
  for(const l of L){ for(let k=-3;k<=(small?6:9);k++)decode(s,l,at(S,i+k*way*step)); } trim(s,i);
  for(const l of ['d','p','m']){ const have=L.includes(l), a=have?near(s,l,i):-1, b=have&&bmp.has(key(s,l,j))?j:a; p.u[l+0].value=texOf(s+l,a,a<0?null:bmp.get(key(s,l,a))); p.u[l+1].value=texOf(s+l,b,b<0?null:bmp.get(key(s,l,b))); if(l==='d')p.ok=a>=0; }
  p.u.m.value=m; p.u.o.value=p.ok?op:0; p.mesh.scale.set(h*S.w/S.h,h,1); p.mesh.position.set(x,y,0); }
function draw(now){ if(scrollY>endY+H*.3){ document.body.classList.add('past'); last=now; return; }   // the story is off screen: leave the machine to the chapters below
  const dt=Math.min(.05,now-last); last=now;
  const pos=st.f+st.r; still=mix(still,Math.abs(pos-(draw.p||0))<.004&&Math.abs(vel)<.02&&st.own<.5?1:0,.12); draw.p=pos;
  // in the workshop the pendant can be turned by hand, and turns slowly by itself until someone touches it
  if(st.own>.5){ if(!grab){ idle+=dt; spin+=vel; vel*=.95; if(!calm&&idle>1.2)spin+=dt*5.2; } } else if(spin){ const to=Math.round(spin/180)*180; spin=mix(spin,to,.12); vel=0; if(Math.abs(spin-to)<.05)spin=0; }
  for(const [n] of PART){ const a=live[n], c=cfg[n], k=calm?1:.11; for(let q=0;q<4;q++){ a.m[q]=mix(a.m[q],METAL[c.m].v[q],k); a.g[q]=mix(a.g[q],GEM[c.g].v[q],k); } shared['m'+n].value.fromArray(a.m); shared['g'+n].value.fromArray(a.g); }
  shared.bg.value.setRGB((ca.r+cb.r)/510,(ca.g+cb.g)/510,(ca.b+cb.b)/510); shared.war.value=st.war; shared.flow.value=st.flow;
  ptr.x+=(ptr.tx-ptr.x)*.06; ptr.y+=(ptr.ty-ptr.y)*.06;
  const h=base()*st.s, x=st.x*W+ptr.x*10, y=mix(small?H/2-h/2:Math.max(0,(H-h)/2),small?H*.13:0,smooth((st.r/143-.28)/.4))+st.y*H;   // hangs from the top edge until the chain has left
  const f=st.f+spin; if(st.own>.5)st.f=180;
  show('t',f,st.rv<1?st.o:0,x,y,h); show('r',st.r,st.rv*st.o,x,y,h); if(!PL.r.ok&&st.rv>0)PL.t.u.o.value=st.o;
  if(st.flow>.3&&st.r<20&&st.rv<.5&&st.o>.5)for(const l of ['d','m'])for(let k=0;k<8;k++)decode('r',l,k*step);   // have the take-apart ready before it starts
  { const keep=st.f; st.f=f; sparkle(now,st.rv>.5,x,y,h/720); st.f=keep; } glints.visible=st.o>.01;
  const R=document.documentElement.style; R.setProperty('--a',`rgb(${ca.r|0},${ca.g|0},${ca.b|0})`); R.setProperty('--b',`rgb(${cb.r|0},${cb.g|0},${cb.b|0})`);
  dm.uniforms.t.value=now; dm.uniforms.y.value=-scrollY/(H*4); dm.uniforms.k.value.set(ptr.x,ptr.y); dm.uniforms.o.value=st.d;
  document.body.classList.toggle('past',scrollY>endY-H*.5); if(scrollY<endY)gl.render(scene,cam); }
let endY=1e9;

/* ---------- the workshop ---------- */
const sets=[['כולו יהלומים',{L:'diamond',R:'diamond',B:'diamond'},'yellow'],['נקי',{L:'none',R:'none',B:'none'},'yellow'],['רק המוח מאיר',{L:'none',R:'none',B:'diamond'},'white'],['המלחמה',{L:'sapphire',R:'ruby',B:'diamond'},'yellow'],['לילה',{L:'diamond',R:'diamond',B:'diamond'},'black']];
let part='all'; const names={all:'הכול',L:'ה־7 המלוטש',R:'ה־7 המוברש',B:'המוח'}; const btn=(t,c,fn)=>{const b=document.createElement('button');b.type='button';b.innerHTML=t;if(c)b.className=c;b.onclick=fn;return b};
sets.forEach(([t,g,m],i)=>$('.sets').append(btn(t,'',()=>{ for(const [n] of PART)cfg[n]={m,g:g[n]}; part='all'; paint(); })));
['all','B','L','R'].forEach(p=>{ const b=btn(names[p],'',()=>{ part=p; paint(); }); b.setAttribute('role','tab'); b.dataset.p=p; $('.parts').append(b); });
for(const [box,T,k] of [['#metals',METAL,'m'],['#stones',GEM,'g']])for(const id in T){ const b=btn(`<i style="--c:${T[id].c}"></i>${T[id].t}`,'sw '+k+' '+id,()=>{ for(const [n] of PART)if(part==='all'||part===n)cfg[n][k]=id; paint(); }); b.setAttribute('role','radio'); b.dataset.v=id; $(box).append(b); }
const sum=(k,T)=>{ const by={}; for(const n of ['B','L','R'])(by[cfg[n][k]]=by[cfg[n][k]]||[]).push(n); const e=Object.entries(by); const T_=v=>v==='none'?'בלי אבנים':T[v].t; return e.length===1?T_(e[0][0])+(e[0][0]==='none'?'':k==='g'?' בכל התליון':''):e.map(([v,n])=>`${T_(v)} ${n.length===2&&!n.includes('B')?'בשתי ה־7':n.map(q=>'ב'+names[q].replace(/^ה/,'')).join(' ו')}`).join(', '); };
const COUNT={L:60,R:60,B:144};
function paint(){ const ns=part==='all'?['L','R','B']:[part], any=PART.some(([n])=>cfg[n].g!=='none');
  $$('.parts button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===part)); shared.lit.value.set(1,1,1);
  for(const [box,k] of [['#metals','m'],['#stones','g']])$$(box+' button').forEach(b=>b.setAttribute('aria-checked',ns.every(n=>cfg[n][k]===b.dataset.v)));
  $$('.sets button').forEach((b,i)=>b.setAttribute('aria-pressed',PART.every(([n])=>cfg[n].g===sets[i][1][n]&&cfg[n].m===sets[i][2])));
  $('.said').textContent=sum('m',METAL)+'. '+sum('g',GEM)+'.'; $('#gems').setAttribute('aria-checked',any);
  const c=PART.reduce((a,[n])=>a+(cfg[n].g==='none'?0:COUNT[n]),0); $('#count').textContent=c?`${c}, בשני הצדדים`:'בלי'; if(PART.some(([n])=>cfg[n].g==='none')){ fetchSet('t','p',6); fetchSet('r','p',6); } }
let was=null; $('#gems').onclick=()=>{ const any=PART.some(([n])=>cfg[n].g!=='none'); if(any){ was=PART.map(([n])=>cfg[n].g); PART.forEach(([n])=>cfg[n].g='none'); } else PART.forEach(([n],i)=>cfg[n].g=was?was[i]:'diamond'); paint(); };
{ const g=$('.grab'); let px=0; g.addEventListener('pointerdown',e=>{ grab=true; px=e.clientX; vel=0; idle=-1e9; g.setPointerCapture(e.pointerId); $('.hint').classList.add('off'); });
  g.addEventListener('pointermove',e=>{ if(!grab)return; const d=(px-e.clientX)*(180/(small?W*1.1:H*1.0)); px=e.clientX; spin+=d; vel=d*.55; }); const up=()=>{ if(grab){ grab=false; idle=-6; } }; g.addEventListener('pointerup',up); g.addEventListener('pointercancel',up);
  g.addEventListener('keydown',e=>{ if(e.key==='ArrowLeft'||e.key==='ArrowRight'){ e.preventDefault(); spin+=e.key==='ArrowLeft'?4:-4; idle=-20; g.setAttribute('aria-valuenow',Math.round((((spin%180)+180)%180)*2)); } }); }

/* ---------- start ---------- */
resize(); build(); paint(); PL.t.mesh.visible=PL.r.mesh.visible=true; gl.compile(scene,cam); const ends=()=>{ endY=$('.stage').offsetHeight; }; ends();
let lw=innerWidth; addEventListener('resize',()=>{ if(small&&innerWidth===lw)return; lw=innerWidth; resize(); build(); ends(); ScrollTrigger.refresh(); });
let lenis; if(!calm){ lenis=new Lenis({lerp:.085,anchors:true}); lenis.on('scroll',ScrollTrigger.update); gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0); }
gsap.ticker.add(t=>{ if(!window.__hold)draw(t); });
const io=new IntersectionObserver(es=>es.forEach(e=>{ const v=e.target; if(e.isIntersecting){ if(!v.src)v.src=HD?v.dataset.src.replace('.mp4','-hd.mp4'):v.dataset.src; if(!calm)v.play().catch(()=>{}); } else v.pause(); }),{rootMargin:'60% 0px'});
$$('video[data-src]').forEach(v=>io.observe(v));
const light=new Set(), dayIO=new IntersectionObserver(es=>{ es.forEach(e=>light[e.isIntersecting?'add':'delete'](e.target)); document.body.classList.toggle('day',light.size>0); },{rootMargin:'0px 0px -92% 0px'}); $$('.print,.s8').forEach(s=>dayIO.observe(s));   // dark header letters on the light chapters
let n=0; const want=2*Math.ceil(180/step/6); tick=()=>$('#load').style.setProperty('--p',Math.min(1,++n/want));
Promise.all([fetchSet('t','d',6),fetchSet('t','m',6)]).then(async()=>{ await Promise.all(['d','m'].flatMap(l=>[0,1,2].map(i=>decode('t',l,i*step*(i?6:1))))); await Promise.all(['d','m'].map(l=>decode('t',l,0))); $('#load').classList.add('ok'); tick=null;
  await Promise.all([fetchSet('r','d',6),fetchSet('r','m',6)]); setTimeout(()=>fetchSet('t','p',6).then(()=>fetchSet('r','p',6)),2500); });
window.__site={HD,calm,io,st,cfg,live,draw,bmp,blobs,lenis,paint,PL,get spin(){return spin},set spin(v){spin=v}};
}
