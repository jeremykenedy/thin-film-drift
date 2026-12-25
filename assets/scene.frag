precision highp float;
varying vec2 local;
varying vec3 ray;
varying float phase,size;
uniform float time,palette,intensity;
uniform sampler2D noiseTex;
vec2 noiseField(vec2 p) {
    vec2 f=fract(p);
    return texture2D(noiseTex,(floor(p)+f*f*(3.-2.*f)+.5)/512.).rg-.5;
}
float softbox(vec3 r,vec3 direction,vec2 scale){
    vec3 n=normalize(direction);
    vec3 u=normalize(cross(n,vec3(0,1,0)));
    vec2 d=vec2(dot(u,r),dot(cross(u,n),r))/scale;
    d*=d;
    return exp(-dot(d,d))*max(0.,dot(n,r));
}
vec3 studio(vec3 r){
    float a=softbox(r,vec3(-.72,.76,-.38),vec2(.5,.067));
    float b=softbox(r,vec3(.92,.31,.36),vec2(.067,.46));
    float c=softbox(r,vec3(-.25,-.78,.72),vec2(.7,.049));
    return vec3(.07,.08,.12)+vec3(2.65,3.2,3.65)*a+
           vec3(1.4,1.65,1.8)*b+vec3(1.,.52,.28)*c;
}
vec3 film(float thickness,float cosine) {
    float transmitted=sqrt(1.-(1.-cosine*cosine)/1.7689);
    vec3 interference=vec3(16.71327*thickness*transmitted)/vec3(650.,530.,445.);
    return .5-.5*cos(interference);
}
void main(){
    float d=dot(local,local);
    if(d>=1.) discard;
    float c=sqrt(1.-d);
    vec3 eye=normalize(ray);
    vec3 side=normalize(cross(vec3(0.,1.,0.),eye));
    vec3 n=side*local.x+cross(eye,side)*local.y-eye*c;
    vec3 r=reflect(eye,n);
    float t=time*.21;
    vec2 p=local*1.3+vec2(phase,t*.24);
    p.y+=.16*sin(p.x*3.8+t+phase);
    p+=noiseField(p*1.5-vec2(t*.2,0.))*.67;
    p+=noiseField(p*3.1+vec2(.2,t*.15))*.21;
    p+=noiseField(p*7.9)*.046;
    float f=noiseField(p*1.26).x;
    float thickness=535.-276.*local.y+306.*f+26.*sin(15.*p.y+phase+t);
    vec3 irid=film(thickness,c);
    vec3 back=film(thickness*.83+82.,c);
    float edge=pow(1.-c,2.4);
    float fresnel=.022+.978*pow(1.-c,5.);
    float light=.24+.76*smoothstep(-.65,.92,n.y);
    vec3 tint=irid*(.004+.8*edge+.18*d*d)*light+back*.009;
    tint+=studio(r)*(.18+.7*fresnel)*(.68+.32*irid);
    tint+=studio(vec3(-r.xy,r.z))*.092*back;
    tint+=exp(-c*7.)*(.68*irid+.37);
    float window=softbox(r,vec3(-.49,.78,-.42),vec2(.15,.056));
    float rim=exp(-abs(c-.24)*45.)*(.2+.8*max(0.,n.y));
    tint+=window*vec3(.63,.76,.93)+rim*(.34+.25*irid);
    if(palette>.5) tint*=palette>1.5?vec3(1.33,.81,.6):vec3(.67,.95,1.32);
    float coverage=1.-smoothstep(1.-.004/size,1.,d);
    tint=1.-exp(-tint*intensity*1.68);
    gl_FragColor=vec4(pow(tint,vec3(.77))*coverage,coverage*(.055+.65*edge));
}
