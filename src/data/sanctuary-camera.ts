// Pixel-space framing for the original 1672 x 941 sanctuary illustration.
// Christ Pantocrator's face sits at (82.7%, 13.0%) in the source image.
const ratio=1672/941;
const christ={x:.827,y:.13};
const clamp=(value:number,min:number,max:number)=>Math.max(min,Math.min(max,value));
export function sanctuaryCamera(width:number,height:number,rtl=false,mobile=width<=600){
  const imageWidth=Math.max(width,height*ratio);
  const imageHeight=imageWidth/ratio;
  const startX=(width-imageWidth)*(mobile?.72:.64);
  const startY=(height-imageHeight)*.35;
  const endWidth=Math.max(imageWidth*(mobile?2.25:1.65),height*ratio*(mobile?2.55:2.06));
  const endHeight=endWidth/ratio;
  const scale=endWidth/imageWidth;
  const targetX=width*(mobile?.5:rtl?.24:.76);
  const targetY=height*(mobile?.32:.3);
  // In Arabic desktop layout the close-up may intentionally reveal the dark
  // background at the right, where the text sits. All other views cover fully.
  const endX=(rtl&&!mobile)?Math.min(0,targetX-christ.x*endWidth):clamp(targetX-christ.x*endWidth,width-endWidth,0);
  const endY=clamp(targetY-christ.y*endHeight,height-endHeight,0);
  return {imageWidth,imageHeight,startX,startY,endX,endY,scale,faceX:endX+christ.x*endWidth,faceY:endY+christ.y*endHeight};
}
