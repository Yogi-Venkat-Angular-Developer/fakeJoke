import { Component } from '@angular/core';
import { JokesService } from './jokes.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  fakeJoke : any[] = [];
  cssColor : any[] = [];
  isShow : boolean = false;
  isShow1 : boolean = false;
  isbtn : boolean = true;
  constructor(private jokes:JokesService){
    jokes.getData().subscribe((data : any) => this.fakeJoke = data);
    jokes.getData1().subscribe((data :any) => this.cssColor = data );
  }

  show(){
    if(this.isShow){
      this.isShow = false;
      this.isbtn = true;
    }else{
      this.isShow =true;
      this.isbtn =false
    }
  }
  show1(){
    if(this.isShow1){
      this.isShow1 = false;
      this.isbtn = true;
    }else{
      this.isShow1 =true;
      this.isbtn =false
    }
  }

  back(){
    if(this.isbtn){
      this.isShow = true;
      this.isbtn = false;
    }else{
      this.isShow =false;
      this.isbtn =true
    }
  }

  
}
