import { Component } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { TeamDataService } from '../team-data.service';

Chart.register(...registerables);
@Component({
  selector: 'app-pie-chart',
  standalone: true,
  imports: [],
  templateUrl: './pie-chart.component.html',
  styleUrl: './pie-chart.component.css',
  providers:[TeamDataService]
})
export class PieChartComponent {

  public winLossChart?:Chart
  public chartConfig?:any;

  constructor(private teamDataService:TeamDataService){

  }
  ngOnInit(){
    this.chartConfig=this.teamDataService.getWinLossDataConfig();
    this.winLossChart= new Chart("winLossChart",this.chartConfig);


  }

}
