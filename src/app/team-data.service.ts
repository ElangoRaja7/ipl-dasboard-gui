import { Injectable } from '@angular/core';
import { PieData } from './pie-chart/pie-data';
import { Data } from './pie-chart/data';
import { DataSets } from './pie-chart/data-sets';


@Injectable({
  providedIn: 'root'
})
export class TeamDataService {

  constructor() { }

  private teamNames?: string[];
  public winLossPie?: PieData;
  public labels: string[] = ["WIN", "LOSS", "TIE", "NA"];

  public winLossData?: Data;
  public winLossDataSet?: Data[];
  public winLossPieChart?:any;
 

  public getTeamNames(): string[] {
    this.teamNames = ["Chennai Super Kings", "Delhi Capitals", "Gujrat Titans", "Kolkata Knight Riders", "Lucknow Super Giants", "Mumbai Indias"
      , "Pujnab Kings", "Rajasthan Rayals", "Rayal Challengers Bengaluru", "Sunrisers Hydrabad"];
    return this.teamNames;
  }

  public getWinLossDataConfig():any {

    this.winLossPie = new PieData();
    this.winLossPie.labels = this.labels;


    this.winLossPie.datasets=[{
      label: "Win-loss",
      data: [60, 30, 5, 5],
      backgroundColor: ['rgb(255, 99, 132)', 'rgb(54, 162, 235)', 'rgb(255, 205, 86)', 'rgb(255, 255, 86)']
      
    }];


    // let winLossPieConfig: any={
    //   type:'pie',
    //   data:{
    //     labels:this.lables,
    //     datasets:[
    //       {
    //         label:"Win-loss",
    //          data: [60, 30, 5, 5],
    //         backgroundcolor:['rgb(255, 99, 132)', 'rgb(54, 162, 235)', 'rgb(255, 205, 86)', 'rgb(255, 255, 86)']
    //       }
    //     ]

    //   }

    // };
//return this.winLossPieChart= new Chart("myChart",winLossPieConfig);
 let winLossPieConfig: any={
      type:'pie',
      data:this.winLossPie

    };

return winLossPieConfig;
  }
}
