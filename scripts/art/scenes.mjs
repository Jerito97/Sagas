// Escenas de cabecera de cada saga: arte propio, calculado con shaders (sin fotos ni imágenes de terceros).
// Uso: PLAYWRIGHT=<ruta a playwright/index.js> node scripts/art/scenes.mjs [saga…]
// Escribe src/sagas/<saga>/scene.webp
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? 'playwright');
const W = Number(process.env.W ?? 1080);
const H = Math.round(W * 1.2);
const OUT = process.env.OUT; // carpeta de prueba opcional

const common = `
precision highp float;
uniform vec2 R; out vec4 O;
float h1(float n){return fract(sin(n)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat2 M=mat2(.8,-.6,.6,.8);
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n2(p);p=M*p*2.03;a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*n3(p);p=p*2.02+vec3(1.7,9.2,3.1);a*=.5;}return s;}
float stars(vec2 p,float d,float th){vec2 g=p*d,i=floor(g),f=fract(g)-.5;float h=h2(i);
 vec2 o=(vec2(h2(i+3.1),h2(i+7.7))-.5)*.7;float r=length(f-o);float b=pow(h2(i+11.),6.);
 return step(th,h)*(smoothstep(.11,.0,r)*(.25+b)+b*.05/(r*r*60.+.3)*smoothstep(.5,.1,r));}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 scene(vec2 p);
void main(){vec3 c=vec3(0);
 for(int i=0;i<AA;i++)for(int j=0;j<AA;j++){vec2 f=gl_FragCoord.xy+vec2(i,j)/float(AA);c+=scene((f*2.-R)/R.x);}
 c/=float(AA*AA);c=aces(c);c=pow(c,vec3(1./2.2));c+=(h2(gl_FragCoord.xy)-.5)*.022;O=vec4(c,1);}
`;

// p.x ∈ [-1,1], p.y ∈ [-1.2,1.2]
const scenes = {
  // Amanecer sobre un planeta inventado, con su luna y una nebulosa tenue.
  'star-wars': `#version 300 es
#define AA 2
${common}
vec3 scene(vec2 p){
 vec3 c=vec3(.0012,.0025,.006);
 float neb=fbm(p*1.3+vec2(fbm(p*2.+4.)*1.4,2.));float neb2=fbm(p*2.6-7.);
 float band=exp(-pow(dot(p-vec2(.1,.55),normalize(vec2(.55,-1.)))*1.5,2.));
 c+=vec3(.012,.05,.085)*pow(neb,2.5)*2.6*band+vec3(.09,.035,.02)*pow(neb2,4.)*3.2*band;
 c*=1.-.6*smoothstep(.45,.7,fbm(p*3.4+20.))*band;
 c+=vec3(.75,.9,1.)*stars(p+3.,26.,.8)*.9+vec3(1.,.9,.75)*stars(p*M+9.,48.,.72)*.5+vec3(1.)*stars(p+20.,95.,.66)*(.12+.5*band);
 // planeta
 vec2 ce=vec2(-.62,-1.72);float rad=1.9;vec3 L=normalize(vec3(.5,.62,-.6));
 vec2 q=(p-ce)/rad;float r=length(q);
 vec2 sun=ce+normalize(L.xy)*rad*1.004;
 float ds=length(p-sun);
 if(r<1.){
  vec3 n=vec3(q,sqrt(1.-r*r));
  vec3 s=n;s.xz=mat2(.8,.6,-.6,.8)*s.xz;
  float land=fbm3(s*3.2+4.);float det=fbm3(s*11.+land*2.);
  vec3 alb=mix(vec3(.01,.035,.05),vec3(.04,.1,.11),smoothstep(.42,.6,land));
  alb=mix(alb,vec3(.3,.17,.09),smoothstep(.52,.66,land+.16*(det-.5)));
  float cl=fbm3(s*vec3(4.,8.5,4.)+fbm3(s*5.)*2.2);cl=smoothstep(.48,.78,cl);
  alb=mix(alb,vec3(.55,.56,.58),cl*.85);
  float d=dot(n,L);float lit=smoothstep(-.06,.55,d);
  vec3 warm=mix(vec3(1.6,.62,.24),vec3(1.5,1.4,1.3),smoothstep(-.02,.35,d));
  c=alb*lit*warm*1.9;
  float fr=pow(1.-n.z,3.2);c+=vec3(.12,.5,.95)*fr*smoothstep(-.35,.45,d)*1.1;
  // luces del lado oscuro
  float ci=smoothstep(.72,.95,n3(s*230.))*smoothstep(.47,.6,land)*smoothstep(.4,.85,fbm3(s*26.)+.12);
  c+=vec3(1.,.55,.2)*ci*smoothstep(.1,-.12,d)*1.6*(1.-cl);
 }
 float at=exp(-max(r-1.,0.)*30.)*step(1.,r);float ang=dot(normalize(q),normalize(L.xy));
 c+=vec3(.12,.5,1.)*at*pow(max(ang*.5+.5,0.),5.)*1.1;
 c+=vec3(.35,.8,1.)*exp(-max(r-1.,0.)*140.)*step(1.,r)*pow(max(ang*.5+.5,0.),7.)*1.3;
 // sol asomando
 c+=vec3(1.,.78,.5)*(.009/(ds*ds+.003))*.5+vec3(1.,.55,.25)*exp(-ds*3.4)*.26;
 vec2 e=p-sun;c+=vec3(1.,.7,.45)*exp(-abs(e.y)*70.)*exp(-abs(e.x)*2.4)*.35;
 // luna
 vec2 m=(p-vec2(-.42,.62))/.15;float mr=length(m);
 float edge=smoothstep(1.,.985,mr);
 if(mr<1.){vec3 n=vec3(m,sqrt(1.-mr*mr));float g=fbm3(n*3.+9.);float cr=0.;
  for(int k=0;k<16;k++){vec3 o=normalize(vec3(h1(float(k)*3.1)-.5,h1(float(k)*5.7)-.5,.12+h1(float(k)*1.3)*.6));float w=.06+.17*h1(float(k)*9.1);float d=length(n-o)/w;cr+=smoothstep(1.,.8,d)*-.22+smoothstep(.18,0.,abs(d-1.))*.2;}
  float d=max(dot(n,normalize(vec3(.8,-.35,.12))),0.);
  c=mix(c,vec3(.5,.5,.52)*(.35+g*.9+cr)*d*1.5+vec3(.003,.007,.012),edge);}
 return c*1.15;}`,

  // Cordillera al caer el sol: relieve calculado con erosión, niebla en el valle y una estrella.
  'lord-of-the-rings': `#version 300 es
#define AA 1
${common}
vec3 nd(vec2 x){vec2 i=floor(x),f=fract(x);vec2 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
 float a=h2(i),b=h2(i+vec2(1,0)),c=h2(i+vec2(0,1)),d=h2(i+vec2(1,1));
 return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
float ter(vec2 x,int o){vec2 p=x*.24+vec2(13.4,2.2);float a=0.,b=1.;vec2 d=vec2(0);
 for(int i=0;i<o;i++){vec3 n=nd(p);d+=n.yz;a+=b*n.x/(1.+dot(d,d));b*=.5;p=M*p*2.;}
 float h=a*3.1;
 // valle central y macizo al fondo
 float v=smoothstep(0.,4.6,abs(x.x-sin(x.y*.35)*.9));
 h*=mix(.24,1.,v);
 h+=2.9*exp(-dot(x-vec2(1.3,15.5),x-vec2(1.3,15.5))*.09)*(.55+.45*a);
 return h;}
const vec3 L=normalize(vec3(-.82,.23,.45));
vec3 sky(vec3 rd){
 float t=clamp(rd.y*1.75+.02,0.,1.);
 vec3 c=mix(vec3(1.05,.46,.17),vec3(.4,.2,.19),smoothstep(0.,.3,t));
 c=mix(c,vec3(.055,.075,.12),smoothstep(.16,.7,t));c=mix(c,vec3(.012,.02,.04),smoothstep(.6,1.,t));
 float s=max(dot(rd,L),0.);c+=vec3(1.3,.6,.2)*pow(s,7.)*.65;
 vec2 q=rd.xz/(rd.y+.16);float cl=fbm(q*vec2(.75,1.7)+vec2(3.,8.)+fbm(q*1.6)*.9);
 float m=smoothstep(.45,.74,cl)*smoothstep(.0,.14,rd.y);
 vec3 cc=mix(vec3(1.35,.58,.24),vec3(.13,.1,.13),smoothstep(.02,.5,rd.y)+.35*smoothstep(.55,.8,cl));
 return mix(c,cc,m*.75);}
vec3 scene(vec2 p){
 vec3 ro=vec3(.0,0.,-3.2);ro.y=ter(ro.xz,6)+1.25;
 vec3 ta=vec3(.35,ro.y+.62,8.);vec3 w=normalize(ta-ro),u=normalize(cross(vec3(0,1,0),w)),v=cross(w,u);
 vec3 rd=normalize((p.x)*u+(p.y+.02)*v+2.05*w);
 float t=.2,h=0.;bool hit=false;
 for(int i=0;i<420;i++){vec3 q=ro+t*rd;h=q.y-ter(q.xz,9);if(h<.0012*t){hit=true;break;}t+=max(h*.32,.002*t);if(t>42.||q.y>9.)break;}
 vec3 c=sky(rd);
 if(!hit){
  float st=stars(p*1.0+5.,34.,.8)+.5*stars(p+13.,70.,.75);c+=vec3(.9,.92,1.)*st*smoothstep(.25,1.,p.y)*.5;
  vec2 e=p-vec2(.46,.8);float d=length(e);
  c+=vec3(1.,.93,.78)*(.0006/(d*d+.00012)*.55+.09*exp(-d*16.)+exp(-abs(e.x)*190.)*exp(-abs(e.y)*15.)*.6+exp(-abs(e.y)*190.)*exp(-abs(e.x)*15.)*.6);
  return c;}
 vec3 q=ro+t*rd;float e=.0022*t;
 vec3 n=normalize(vec3(ter(q.xz-vec2(e,0),12)-ter(q.xz+vec2(e,0),12),2.*e,ter(q.xz-vec2(0,e),12)-ter(q.xz+vec2(0,e),12)));
 float sh=1.,s=.05;for(int i=0;i<60;i++){vec3 k=q+L*s;float y=k.y-ter(k.xz,6);sh=min(sh,14.*y/s);if(sh<.0||s>12.)break;s+=max(.06,y*.6);}sh=clamp(sh,0.,1.);
 float rock=fbm(q.xz*7.);
 vec3 alb=mix(vec3(.055,.05,.045),vec3(.13,.11,.09),rock);
 float grass=smoothstep(.62,.88,n.y)*smoothstep(2.1,1.1,q.y);
 alb=mix(alb,mix(vec3(.028,.045,.016),vec3(.075,.08,.025),fbm(q.xz*13.)),grass);
 float snow=smoothstep(1.75,2.5,q.y+rock*.7)*smoothstep(.46,.72,n.y);alb=mix(alb,vec3(.62,.66,.75),snow);
 // bosque oscuro en las laderas bajas
 float f=smoothstep(.5,.62,fbm(q.xz*1.7+3.))*smoothstep(1.7,1.,q.y)*smoothstep(.55,.75,n.y);alb*=1.-.72*f*(.6+.4*n2(q.xz*40.));
 float d=max(dot(n,L),0.);
 vec3 li=d*sh*vec3(3.5,1.55,.62)+(.5+.5*n.y)*vec3(.13,.17,.27)+max(dot(n,normalize(vec3(-L.x,0.,-L.z))),0.)*vec3(.1,.07,.06);
 vec3 col=alb*li*1.5;
 float fog=1.-exp(-pow(t*.043,1.7));float low=exp(-max(q.y-.35,0.)*1.7)*(1.-exp(-t*.12));
 vec3 fc=mix(vec3(.13,.13,.17),vec3(.85,.4,.19),pow(max(dot(rd,normalize(vec3(L.x,.02,L.z))),0.),3.));
 col=mix(col,fc*.75,clamp(fog*.85+low*.6*(.55+.8*fbm(q.xz*.8+vec2(q.y))),0.,.93));
 return col*1.05;}`,

  // Noche de luna: castillo propio de muchas torres, ventanas encendidas y su reflejo en el lago.
  'harry-potter': `#version 300 es
#define AA 3
${common}
const vec2 MO=vec2(.30,.62);
float box(vec2 p,vec2 c,vec2 b){vec2 d=abs(p-c)-b;return max(d.x,d.y);}
// torre: cuerpo, corona y chapitel
float tw(vec2 p,float x,float w,float top,float cap){p.x-=x;float d=max(abs(p.x)-w,p.y-top);
 d=min(d,max(abs(p.x)-w*1.28,abs(p.y-top+.012)-.014));
 float k=(p.y-top)/cap;float hw=w*1.32*pow(max(1.-k,0.),1.12);d=min(d,max(abs(p.x)-hw,max(top-p.y,p.y-top-cap)));
 d=min(d,max(abs(p.x)-.0018,max(top-p.y,p.y-top-cap-.035)));return d;}
float cren(vec2 p,float x0,float x1,float top){float d=max(max(x0-p.x,p.x-x1),p.y-top);
 float m=max(max(x0-p.x,p.x-x1),max(p.y-top-.014,abs(fract(p.x*34.)-.5)/34.-.0085));return min(d,m);}
float castle(vec2 p){float d=1e3;
 d=min(d,tw(p,-.10,.062,.40,.25));d=min(d,tw(p,-.185,.03,.33,.15));d=min(d,tw(p,-.005,.028,.36,.14));
 d=min(d,tw(p,-.36,.043,.24,.17));d=min(d,tw(p,-.445,.022,.14,.1));d=min(d,tw(p,-.275,.021,.2,.09));
 d=min(d,tw(p,.13,.034,.21,.15));d=min(d,tw(p,.235,.05,.13,.17));d=min(d,tw(p,.33,.024,.09,.1));d=min(d,tw(p,.44,.034,.01,.13));
 d=min(d,tw(p,-.56,.03,.03,.12));
 d=min(d,cren(p,-.46,.33,.045));d=min(d,cren(p,-.34,.02,.14));d=min(d,cren(p,.3,.45,-.04));d=min(d,cren(p,-.56,-.4,-.03));
 // gran salón con techo a dos aguas y pináculos
 float g=max(abs(p.x-.115)-.115,p.y-.12-.11*(1.-abs(p.x-.115)/.115));d=min(d,max(g,-1.));
 for(int i=0;i<4;i++)d=min(d,tw(p,.02+float(i)*.063,.006,.1,.05));
 return d;}
float cliff(vec2 p){float a=p.x+.06;float y=-.06-.12*smoothstep(.3,.62,abs(a))-.3*pow(abs(a)/.86,3.)+(fbm(vec2(p.x*5.,1.))-.5)*.2*smoothstep(.2,.6,abs(a))+(abs(n2(vec2(p.x*19.,4.))-.5)-.2)*.05+(fbm(vec2(p.x*60.,4.))-.5)*.03;return p.y-y;}
float win(vec2 p,float x,float y,vec2 g,vec2 n,float s){vec2 q=(p-vec2(x,y))/g;vec2 i=floor(q);if(i.x<0.||i.y<0.||i.x>=n.x||i.y>=n.y)return 0.;
 vec2 f=(fract(q)-.5)*g;float on=step(.34,h2(i+vec2(x,y)*37.));float w=.0032*s,h=.0085*s;
 float d=max(abs(f.x)-w,max(-f.y-h,length(vec2(f.x,max(f.y-h*.45,0.)))-w));return on*smoothstep(.0016,-.0006,d)*(.55+.45*h2(i+x));}
float wins(vec2 p){float a=0.;
 a+=win(p,-.142,.08,vec2(.028,.062),vec2(3,5),1.);a+=win(p,-.385,.05,vec2(.025,.055),vec2(2,3),.9);
 a+=win(p,-.2,.17,vec2(.03,.06),vec2(1,2),.8);a+=win(p,-.02,.17,vec2(.03,.06),vec2(1,3),.8);
 a+=win(p,.115,.06,vec2(.03,.06),vec2(1,2),.9);a+=win(p,.21,-.03,vec2(.025,.055),vec2(2,3),.9);a+=win(p,.427,-.08,vec2(.026,.05),vec2(1,2),.8);
 a+=win(p,-.33,-.035,vec2(.034,.06),vec2(5,1),.9);a+=win(p,-.573,-.06,vec2(.026,.05),vec2(1,2),.8);
 // vitrales altos del salón
 vec2 q=p-vec2(.03,.0);float i=floor(q.x/.034);if(i>=0.&&i<5.){float f=(fract(q.x/.034)-.5)*.034;float d=max(abs(f)-.0068,max(-q.y+.005,q.y-.066+abs(f)*1.4));a+=smoothstep(.0016,-.0006,d)*1.1*(.8+.2*sin(q.y*300.));}
 return a;}
vec3 sky(vec2 p){
 float y=p.y;vec3 c=mix(vec3(.034,.032,.075),vec3(.005,.009,.028),smoothstep(-.2,.75,y));c+=vec3(.13,.05,.05)*exp(-max(y+.2,0.)*4.5)*.55;
 float d=length(p-MO);
 c+=vec3(.9,.92,1.)*(stars(p+2.,30.,.8)*.7+stars(p*M+8.,62.,.74)*.4)*smoothstep(.1,.6,y);
 float disc=smoothstep(.172,.168,d);float g=fbm(p*9.+3.);
 c=mix(c,vec3(1.,.86,.6)*(.12+1.05*g)*1.05,disc);
 c+=vec3(.62,.58,.5)*exp(-max(d-.17,0.)*7.)*.2+vec3(.16,.2,.4)*exp(-d*1.9)*.2;
 vec2 q=p*vec2(1.,2.5);float cl=fbm(q*1.5+vec2(1.3,fbm(q*2.1+5.)*1.5));float m=smoothstep(.47,.78,cl);
 float lit=exp(-d*2.4);vec3 cc=mix(vec3(.01,.012,.03),vec3(.62,.54,.46),lit*.8)*(.55+1.*smoothstep(.75,.45,cl));
 c=mix(c,cc,m*.82);return c;}
vec3 land(vec2 p){
 vec3 c=sky(p);
 for(int i=0;i<3;i++){float k=float(i);float y=-.02-.085*k+(fbm(vec2(p.x*(1.5+k*.7)+k*9.+2.,2.))-.5)*(.52-.08*k)+.13*abs(p.x)*(1.-k*.2)+(fbm(vec2(p.x*30.,k))-.5)*.012*k;
  c=mix(c,mix(vec3(.032,.032,.068),vec3(.009,.01,.025),k/2.),smoothstep(.002,-.002,p.y-y));}
 // bruma detrás del castillo
 c+=vec3(.075,.06,.085)*exp(-pow((p.y+.1)*5.,2.))*fbm(p*vec2(2.,5.)+3.)*1.2;
 float d=min(castle(p),cliff(p));
 if(d<.002){float e=.004;float gx=castle(p+vec2(e,0))-castle(p-vec2(e,0));
  float inC=step(castle(p),cliff(p));
  vec3 s=vec3(.004,.0042,.011);s+=vec3(.011,.0105,.018)*fbm(p*vec2(40.,60.))*(.4+.6*smoothstep(-.3,.4,p.y));
  // filo de luna del lado derecho
  float rim=smoothstep(-.011,0.,castle(p))*step(0.,gx);s+=vec3(.2,.19,.2)*rim*inC*smoothstep(-.1,.25,p.y);
  s+=(vec3(.03,.029,.045)*smoothstep(.04,0.,-cliff(p))+vec3(.022,.021,.034)*smoothstep(.5,.75,fbm(p*vec2(16.,9.)+7.)))*(1.-inC);
  c=mix(c,s,smoothstep(.002,-.001,d));}
 float w=wins(p);c=mix(c,vec3(2.3,1.15,.36),clamp(w,0.,1.));
 float gl=0.;for(int i=0;i<16;i++){float a=float(i)*2.4,r=.012+.0055*float(i);gl+=wins(p+vec2(cos(a),sin(a))*r)*exp(-r*22.);}
 c+=vec3(1.,.48,.14)*gl*.075;
 return c;}
vec3 scene(vec2 p){p.y-=.04;
 float wl=-.42;
 if(p.y>wl)return land(p);
 float dz=(wl-p.y);float k=1./(dz+.06);
 float rp=(fbm(vec2(p.x*3.5,k*7.))-.5)*.05+(n2(vec2(p.x*16.*k*.25,k*24.))-.5)*.03;
 vec2 q=vec2(p.x+rp*(.35+dz*1.6),2.*wl-p.y+rp*dz*3.2);
 vec3 c=vec3(0);for(int i=0;i<5;i++)c+=land(q+vec2(0.,(float(i)-2.)*.011*(.4+dz*4.)));c/=5.;
 c*=mix(vec3(.62,.66,.8),vec3(.3,.34,.5),smoothstep(0.,.7,dz));
 c+=vec3(.55,.5,.42)*smoothstep(.62,.9,n2(vec2(p.x*22.,k*42.)))*exp(-abs(p.x-MO.x)*4.2)*.2*smoothstep(0.,.1,dz);
 c+=vec3(.03,.028,.045)*exp(-dz*26.);
 return c;}`,
};

const wanted = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const [id, fs] of Object.entries(scenes)) {
  if (wanted.length && !wanted.includes(id)) continue;
  const page = await browser.newPage();
  const data = await page.evaluate(
    async ({ fs, W, H }) => {
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const gl = c.getContext('webgl2', { preserveDrawingBuffer: true });
      const sh = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        return s;
      };
      const p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}'));
      gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      gl.useProgram(p);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(gl.getUniformLocation(p, 'R'), W, H);
      gl.enable(gl.SCISSOR_TEST);
      // Por franjas, para no trabar el navegador.
      for (let y = 0; y < H; y += 60) {
        gl.scissor(0, y, W, 60);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.finish();
        await new Promise((r) => setTimeout(r));
      }
      return c.toDataURL('image/webp', 0.84);
    },
    { fs, W, H },
  );
  const file = OUT ? `${OUT}/${id}.webp` : new URL(`../../src/sagas/${id}/scene.webp`, import.meta.url);
  const buf = Buffer.from(data.split(',')[1], 'base64');
  writeFileSync(file, buf);
  console.log(id, `${Math.round(buf.length / 1024)} KB`);
  await page.close();
}
await browser.close();
