import { Injectable } from '@angular/core';
import { MockTimeService } from './mock-time.service';

@Injectable({
  providedIn: 'root'
})
export class TimeService {

  constructor(private mocktime:MockTimeService) { }

  getCurrenttime():Date{
    return new Date();
    //return this.mocktime.getCurrentTime();
  }
}
