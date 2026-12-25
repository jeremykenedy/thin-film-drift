attribute vec2 grid;
uniform float time,aspect,index;
varying highp vec2 local;
varying highp vec3 ray;
varying highp float phase;
varying highp float size;

void main() {
    float i=index;
    phase=i*2.39996;
    float depth=fract(.13+i*.381966);
    size=.135+.375*depth;
    float base=fract(i*.618034+.17)*1.88-.94;
    float elevation=fract(i*.42857+.34+time*(.009+.006*depth));
    vec2 center=vec2(base*aspect+.14*sin(time*.22+phase),
                     (2.*elevation-1.)*(1.02+size));
    center.y+=.018*sin(time*.51+phase);
    local=(grid*2.-1.)*1.04;
    vec2 point=center+local*size;
    ray=vec3(point*.21,1.);
    gl_Position=vec4(point.x/aspect,point.y,0.,1.);
}
