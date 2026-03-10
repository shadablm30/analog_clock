import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CLOCK_CONSTANTS as CC } from './clock.constants';
import { TimeService } from '../services/time.service';

@Component({
  selector: 'app-clock',
  imports: [CommonModule],
  templateUrl: './clock.component.html',
  styleUrl: './clock.component.scss'
})
export class ClockComponent implements OnInit{
  [x: string]: any;

  //Rotation angles
  hours:number=0;
  minutes:number=0;
  seconds:number=0;
  clock_Numbers=this.generateClockNumber();

  generateClockNumber(){
    const numbers=[];
    const centerOffset = CC.CENTER_OFFSET;
    const radius = CC.RADIUS;

    //loop through the numbers 1 to 122 to calculate thier positions

    for(let n=1; n<=12; n++){
      const angle = (n-3)* CC.DEGREEES_PER_HOUR * CC.DEG_TO_RAD;
      const top = centerOffset + radius * Math.sin(angle);
      const left = centerOffset + radius * Math.cos(angle);

      numbers.push({
        number:n,
        position:{
          top: `${top}%`,
          left:`${left}%`
        },
      });
    }
    return numbers;
  }

  constructor(private timeService:TimeService){}

  ngOnInit(){
    this.updateClock();
    setInterval(()=>this.updateClock(),1000);
  }

  updateClock(){

    const now = this.timeService.getCurrenttime();
    this.hours = now.getHours()%12 * CC.DEGREEES_PER_HOUR+now.getMinutes() *CC.MINUTE_ADJUSTMENT + CC.OFFSET_ROTATION;
    this.minutes = now.getMinutes()*CC.DEGREES_PER_MINUTE_SECOND + now.getSeconds() *CC.SECOND_ADJUSTMENT +CC.OFFSET_ROTATION;
    this.seconds = now.getSeconds()*CC.DEGREES_PER_MINUTE_SECOND + CC.OFFSET_ROTATION;

  }

}
