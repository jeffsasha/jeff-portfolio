import type * as React from "react";
import type { NamedExoticComponent } from "react";
interface DotFieldProps { dotRadius?:number; dotSpacing?:number; cursorRadius?:number; bulgeStrength?:number; gradientFrom?:string; gradientTo?:string; sparkle?:boolean; waveAmplitude?:number; bulgeOnly?:boolean; cursorForce?:number; className?:string; style?:React.CSSProperties; }
declare const DotField: NamedExoticComponent<DotFieldProps>;
export default DotField;
