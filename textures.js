// Thread textures. One offscreen WebGL context renders every canvas on the page.
(() => {
  const glc = document.createElement('canvas');
  const gl = glc.getContext('webgl2', { antialias: false, alpha: false });
  window.Tex = { ok: !!gl, tangle() {}, weave() {}, setText() {} };
  if (!gl) return;

  const HEAD = `#version 300 es
  precision highp float; out vec4 o;
  uniform vec2 uRes; uniform float uUnit, uTime, uSeed;
  float h1(float n){ return fract(sin(n*127.1+uSeed*3.17)*43758.5453); }
  float h2(float a,float b){ return h1(a*17.31+b*3.73); }
  mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }
  `;

  // Layers of ribbons made of fine lines. uComb sweeps left to right and pulls them straight.
  const TANGLE = HEAD + `
  uniform float uComb, uFreq, uGroove, uWide; uniform vec3 uPal[6]; uniform vec3 uRow[5];
  uniform vec3 uMouse; uniform float uDark; uniform sampler2D uText;
  float lines(float v, out float id){
    float x=v*uFreq; id=floor(x);
    float w=fwidth(x); float l=.5+.5*cos((x-.5)*6.28318-3.14159*0.);
    return mix(l,.55,smoothstep(.35,.9,w));
  }
  vec3 ramp(float t){ t=clamp(t,0.,.999)*4.; int i=int(t); return mix(uRow[i],uRow[i+1],smoothstep(0.,1.,fract(t))); }
  vec3 word(float x){
    vec3 a=vec3(1.,.76,.2),b=vec3(1.,.47,.29),c=vec3(1.,.6,.72),d=vec3(.96,.64,.95),e=vec3(.5,.68,1.),f=vec3(.3,.9,.75);
    x=clamp((x-.12)/.76,0.,1.)*5.;
    return x<1.?mix(a,b,x):x<2.?mix(b,c,x-1.):x<3.?mix(c,d,x-2.):x<4.?mix(d,e,x-3.):mix(e,f,x-4.);
  }
  void main(){
    vec2 uv=gl_FragCoord.xy/uRes; vec2 p=(gl_FragCoord.xy-.5*uRes)/uUnit;
    vec2 md=p-uMouse.xy; p+=md*exp(-dot(md,md)*22.)*uMouse.z*.22;
    vec3 col=vec3(0.); float tr=1., shade=1.;
    float sweep=mix(-.45,1.3,uComb);
    for(int i=0;i<8;i++){
      float L=float(i);
      float a=mix(-1.25,1.25,h1(L+1.3)); if(i==7) a=.5;
      vec2 n=vec2(sin(a),cos(a)), t=vec2(n.y,-n.x);
      float s=dot(p,t), ph=h1(L+9.1)*6.28;
      float v=dot(p,n)+.25*sin(s*2.1+ph+uTime*.05)+.06*sin(s*4.6+ph*2.3-uTime*.07)+h1(L+4.)*3.;
      float fr=sweep+(h1(L+21.)-.5)*.22+.1*sin(p.y*3.+L);
      float k=smoothstep(fr-.02,fr+.42,uv.x);
      float vv=mix(p.y+h1(L+4.)*3.,v,uComb<=0.001?1.:k);
      float w=uWide*mix(.75,1.5,h1(L+31.));
      float q=vv/w, id=floor(q), f=q-id;
      float dens=i==7?2.:.36;
      float on=step(h2(id,L+50.),dens);
      float lid; float ln=lines(vv,lid);
      float al=on*smoothstep(fr+(h2(id,L)-.5)*.12,fr+.17+(h2(id,L)-.5)*.12,uv.x);
      float c1=floor(h2(id,L+60.)*5.99), c2=floor(h2(id,L+70.)*5.99);
      vec3 c=mix(uPal[int(c1)],uPal[int(c2)],h2(lid,L+80.)*mix(.55,.12,uDark));
      float e=abs(2.*f-1.);
      float lit=mix(.62+.5*pow(.5+.5*sin(s*3.3+h2(id,L)*6.28),1.6),.92,uDark*.55);
      c*=lit*(1.-.42*pow(e,5.));
      c*=mix(uGroove,1.18,mix(ln,sqrt(ln),uDark));
      c+=pow(ln,5.)*.17*lit*(1.-uDark);
      col+=tr*al*shade*c;
      // soft shadow this ribbon drops on whatever lies underneath
      float lft=step(h2(id-1.,L+50.),dens), rgt=step(h2(id+1.,L+50.),dens);
      float d=min(mix(9.,f*w,lft),mix(9.,(1.-f)*w,rgt));
      shade*=mix(1.,mix(mix(.5,.62,uDark),1.,smoothstep(0.,.07,d)),(1.-on)*smoothstep(fr,fr+.25,uv.x));
      tr*=1.-al;
    }
    float bend=smoothstep(sweep-.15,sweep+.35,uv.x);
    float y=p.y+.1*bend*sin(p.x*3.+p.y*3.)+.004*sin(p.x*5.+p.y*30.+uTime*.6);
    float lid; float ln=lines(y,lid);
    vec3 base=ramp(1.-(p.y*uUnit/uRes.y+.5)+(h1(lid)-.5)*.09);
    base*=mix(uGroove*.9,1.12,ln)*(.88+.2*h1(lid+7.)); base+=pow(ln,8.)*.13*(1.-uDark);
    if(uDark>.5){
      float yc=((lid+.5)/uFreq-y+p.y)*uUnit/uRes.y+.5;
      float x=uv.x+(h1(lid+3.)-.5)*.0016;
      float m=smoothstep(.35,.65,texture(uText,vec2(x,yc)).r);
      vec3 dark=vec3(.012,.075,.05)+vec3(.03,.13,.09)*pow(ln,3.);
      vec3 wc=word(uv.x)*mix(.5,1.12,ln)+pow(ln,5.)*.2;
      base=mix(dark,wc,m);
      float near=1.-smoothstep(sweep+.12,sweep+.34,uv.x);
      col=mix(col,wc,(1.-tr)*m*near*.8);
      tr*=1.;
    }
    o=vec4(col+tr*base*mix(1.,shade,.5),1.);
  }`;

  // A 2/2 twill of twisted cords, from open net to tight cloth.
  const WEAVE = HEAD + `
  uniform float uCell, uW, uBend, uFocus, uTwist; uniform vec2 uOff;
  uniform vec3 uA[5]; uniform vec3 uB[5]; uniform vec3 uAccent; uniform float uGroup;
  vec3 cord(vec3 c,float a,float s,float r){
    float cyl=sqrt(max(0.,1.-a*a));
    float ph=s*uTwist+asin(clamp(a,-1.,1.))*.36;
    float px=fwidth(s)*uTwist;
    float st=mix(.5+.5*sin(ph*6.28318),.5,smoothstep(.25,.7,px));
    float fb=.5+.5*sin(ph*6.28318*9.); fb=mix(fb,.5,smoothstep(.02,.055,px));
    float h=sin(clamp(r,0.,1.)*3.14159);
    float l=(.32+.75*cyl)*(.62+.46*pow(h,.6));
    vec3 k=c*l*(.78+.34*st)*(.74+.4*fb);
    return k+pow(st,3.)*cyl*h*(.09+.08*fb)*(.4+c);
  }
  vec3 pickA(float i){
    if(uFocus>.5&&abs(i+.5)<2.) return uA[4];
    if(uAccent.r>=0.&&mod(i+6.,26.)<.5) return uAccent;
    return uA[int(h1(floor(i/uGroup)+11.)*4.99)];
  }
  vec3 pickB(float j){
    if(uFocus>.5&&abs(j+.5)<2.) return uB[0];
    return uB[int(h1(floor(j/uGroup)+77.)*4.99)];
  }
  void main(){
    vec2 p=(gl_FragCoord.xy-.5*uRes)/uUnit;
    vec2 g=p+uBend*vec2(.05*sin(p.y*4.2+p.x*1.7+1.)+.025*sin(p.y*9.),.06*sin(p.x*3.6+p.y*1.4)+.03*sin(p.x*7.5+2.+uTime*.15));
    vec2 u=rot(.25)*g*uUnit/uCell+uOff;
    vec2 c=floor(u), f=u-c;
    float m=mod(c.x+c.y,4.);
    float ax=(f.x-.5)/uW, ay=(f.y-.5)/uW;
    bool inA=abs(ax)<1., inB=abs(ay)<1., aTop=m<2.;
    float rA=aTop?(m+f.y)*.5:.04, rB=aTop?.04:(m-2.+f.x)*.5;
    vec3 A=cord(pickA(c.x),ax,u.y,rA), B=cord(pickB(c.y),ay,u.x,rB);
    // dim cords behind the open net
    float b=(fract(u.x+.5+.12*sin(u.y*.6))-.5)/(uW*1.05);
    vec3 col=mix(uA[0]*.035,uA[int(h1(c.x)*4.99)]*.13*sqrt(max(0.,1.-b*b)),step(abs(b),1.));
    if(aTop){ if(inA) col=A; else if(inB) col=B*(.55+.45*smoothstep(1.,1.9,abs(ax))); }
    else { if(inB) col=B; else if(inA) col=A*(.55+.45*smoothstep(1.,1.9,abs(ay))); }
    o=vec4(col,1.);
  }`;

  const VS = `#version 300 es
  void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0.,1.); }`;
  const compile = (fs) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
      gl.attachShader(p, sh);
    }
    gl.linkProgram(p);
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const a = gl.getActiveUniform(p, i), n = a.name.replace('[0]', '');
      u[n] = { loc: gl.getUniformLocation(p, a.name), type: a.type };
    }
    return { p, u };
  };
  const progs = { tangle: compile(TANGLE), weave: compile(WEAVE) };
  gl.bindVertexArray(gl.createVertexArray());
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));

  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const flat = new Map();
  const colours = (list) => {
    if (typeof list[0] === 'number') return list;
    const k = list.join();
    if (!flat.has(k)) flat.set(k, list.flatMap(hex));
    return flat.get(k);
  };

  function draw(kind, canvas, scale, uni) {
    const w = Math.max(2, Math.round(canvas.clientWidth * scale)), h = Math.max(2, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    if (glc.width < w || glc.height < h) { glc.width = Math.max(glc.width, w); glc.height = Math.max(glc.height, h); }
    const { p, u } = progs[kind];
    gl.viewport(0, 0, w, h); gl.useProgram(p);
    const all = { uTime: 0, uSeed: 1, uUnit: canvas.clientHeight, ...uni, uRes: [w, h] };
    all.uUnit *= scale; if (all.uCell) all.uCell *= scale;
    for (const k in all) {
      const d = u[k]; if (!d) continue;
      const v = all[k];
      if (d.type === gl.FLOAT) gl.uniform1f(d.loc, v);
      else if (d.type === gl.FLOAT_VEC2) gl.uniform2fv(d.loc, v);
      else if (d.type === gl.FLOAT_VEC3) gl.uniform3fv(d.loc, typeof v === 'string' ? hex(v) : colours(v));
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.getContext('2d').drawImage(glc, 0, glc.height - h, w, h, 0, 0, w, h);
  }

  Tex.tangle = (c, scale, u) => draw('tangle', c, scale, { uComb: 0, uFreq: 120, uGroove: .5, uWide: .2, uDark: 0, uMouse: [0, 0, 0], ...u });
  Tex.weave = (c, scale, u) => draw('weave', c, scale, { uCell: 30, uW: .5, uBend: 1, uFocus: 0, uTwist: .9, uOff: [0, 0], uAccent: [-1, 0, 0], uGroup: 1, ...u });
  Tex.setText = (source) => {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    for (const [k, v] of [['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR'], ['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE']]) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_' + k], gl[v]);
  };
})();
