// 200 Hz. All distances in metres, angular rates in rad/s. Zero-init on reset.
struct Loop { float count,speed,integral,pwm,target; };
struct State {
 Loop wheel[2];
 float error,last,deriv,integral,P,I,D,lost,brake,base,heading,encHeading,done,staleL,staleR,fault;
};
static inline float limit(float x,float a,float b){return x<a?a:x>b?b:x;}
extern "C" void control(State* s,int bits,int left,int right,float gyroYaw,float volts,
 float speed,float kp,float ki,float kd,float wp,float wi,float turn, int mode,float trim){
 constexpr float dt=.005f,step=.20420352f/1040,track=.129f;
 float delta=((right-s->wheel[1].count)-(left-s->wheel[0].count))*step/track;
 s->encHeading+=delta;
 s->heading=.85f*gyroYaw+.15f*s->encHeading;
 int n=0,sum=0;
 for(int i=0;i<8;i++)if(bits&(1<<i)){sum+=7-2*i;n++;}
 s->lost=n?0:s->lost+1;
 float diff=0;
 s->base+=limit(speed-s->base,mode==4?-.013f:-.009f,mode==4?.011f:.006f);
 if(mode==1){
   float e=turn-s->heading;
   s->base=0;
   diff=limit(.36f*e,-.19f,.19f);
   if(e<.022f&&e>-.022f)s->done=1;
 }else if(mode==2||mode==3){
   float cap=mode==3?.22f:.08f; diff=limit(trim,-cap,cap);
   s->deriv=s->integral=s->last=0;
 }else{
   float e=n?float(sum)/n:s->last;
   s->error=e;
   s->deriv+=.12f*((e-s->last)/dt-s->deriv);
   s->last=e;
   s->integral=limit(s->integral+e*dt,-.4f,.4f);
   s->P=kp*e;s->I=ki*s->integral;s->D=kd*s->deriv;
   diff=limit(s->P+s->I+s->D,-.21f,.21f);
   if(s->lost>=16)s->done=1;
 }
 // Detect prolonged missing counts under load and divergent yaw estimates.
 s->staleL=(left==s->wheel[0].count&&__builtin_fabsf(s->wheel[0].pwm)>.22f)?s->staleL+1:0;
 s->staleR=(right==s->wheel[1].count&&__builtin_fabsf(s->wheel[1].pwm)>.22f)?s->staleR+1:0;
 if(!s->done){
   if(s->staleL>=20||s->staleR>=20)s->fault=1;
   else if(mode==1&&__builtin_fabsf(s->encHeading-gyroYaw)>.25f)s->fault=2;
   if(s->fault)s->done=1;
 }
 s->brake=s->done;
 for(int i=0;i<2;i++){
   Loop& w=s->wheel[i];
   float count=i?right:left;
   w.speed+=.3f*((count-w.count)*step/dt-w.speed);
   w.count=count;
   w.target=s->done?0:s->base+(i?diff:-diff);
   float err=w.target-w.speed;
   float ff=w.target*7.4f/(1.53153f*limit(volts,5,9));
   float u=ff+wp*err+w.integral;
   if(!s->done&&u*err<.88f*__builtin_fabsf(err))w.integral=limit(w.integral+wi*err*dt,-.22f,.22f);
   w.pwm=s->done?0:limit(.88f*u+(u>0?.12f:u<0?-.12f:0),-1,1);
 }
}
