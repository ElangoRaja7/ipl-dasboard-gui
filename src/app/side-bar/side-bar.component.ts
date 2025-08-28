import { Component } from '@angular/core';
import { TeamDataService } from '../team-data.service';
import { CommonModule } from '@angular/common';
import {Chart, registerables} from 'chart.js';

Chart.register(...registerables)

@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.css',
  providers:[TeamDataService]
})
export class SideBarComponent {
   teamNames?:string[];

    public pieChartConfig?:any;

  constructor(private teamDataService: TeamDataService){

  }
  ngOnInit(){
    this.teamNames=this.teamDataService.getTeamNames();
  }



  //   this.pieChartConfig={
  //   type:'pie',
  // }

}
